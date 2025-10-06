package in.myspring.moneymanager.controller;

import java.net.URI;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import in.myspring.moneymanager.dto.AuthDTO;
import in.myspring.moneymanager.dto.ChangePasswordDTO;
import in.myspring.moneymanager.dto.ProfileDTO;
import in.myspring.moneymanager.dto.TokenResponseDTO;
import in.myspring.moneymanager.service.ProfileService;
import in.myspring.moneymanager.service.store.JwtTokenStore;
import in.myspring.moneymanager.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;

@RestController
@RequiredArgsConstructor
@Validated
public class ProfileController {
    @Value("${money.manager.frontend.url}")
    private String frontendUrl;

    private final JwtTokenStore jwtTokenStore;
    private final ProfileService profileService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<ProfileDTO> registerProfile(@RequestBody ProfileDTO profileDTO) {
        ProfileDTO registeredProfile = profileService.registerProfile(profileDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(registeredProfile);
    }

    @GetMapping("/activate")
    public ResponseEntity<Void> activateProfile(@RequestParam String token) {
        boolean isActivated = profileService.activateProfile(token);
        String redirectUrl = null;
        if (isActivated) {
            redirectUrl = frontendUrl + "/activation-success";
        } else {
            redirectUrl = frontendUrl + "/activation-failed";
        }
        HttpHeaders headers = new HttpHeaders();
        headers.setLocation(URI.create(redirectUrl));
        return new ResponseEntity<>(headers, HttpStatus.FOUND); // 302 Redirect
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthDTO authDTO) {
        try {
            if (!profileService.isAccountActive(authDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of(
                    "message",
                    "Account is not active. Please activate your account first."
                ));
            }
            TokenResponseDTO response = profileService.authenticateAndGenerateToken(authDTO);
            return ResponseEntity.ok(response);
        } catch(Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                "message",
                e.getMessage()
            ));
        }
    }

    @PostMapping("/login-with-cookie")
    public ResponseEntity<?> login(@RequestBody AuthDTO authDTO, HttpServletResponse response) {
        try {
            if (!profileService.isAccountActive(authDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of(
                    "message",
                    "Account is not active. Please activate your account first."
                ));
            }
            TokenResponseDTO tokens = profileService.authenticateAndGenerateToken(authDTO);

            String accessToken = tokens.getAccessToken();
            String refreshToken = tokens.getRefreshToken();

            // Luu token vao Redis
            String accessJti = jwtUtil.extractJti(accessToken);
            String refreshJti = jwtUtil.extractJti(refreshToken);
            jwtTokenStore.storeToken(accessJti, jwtUtil.getRemainingExpirationMillis(accessToken), authDTO.getEmail()); // TTL = 1h
            jwtTokenStore.storeToken(refreshJti, jwtUtil.getRemainingExpirationMillis(refreshToken), authDTO.getEmail()); // TTL = 7d

            ResponseCookie accessCookie = ResponseCookie.from("access_token", accessToken)
                .httpOnly(true)
                .secure(false) // bật nếu dùng HTTPS
                .sameSite("Lax")
                .path("/")
                .maxAge(24 * 60 * 60)
                .build();

            ResponseCookie refreshCookie = ResponseCookie.from("refresh_token", refreshToken)
                .httpOnly(true)
                .secure(false) // bật nếu dùng HTTPS
                .sameSite("Lax")
                .path("/")
                .maxAge(10 * 24 * 60 * 60)
                .build();

            response.addHeader(HttpHeaders.SET_COOKIE, accessCookie.toString());
            response.addHeader(HttpHeaders.SET_COOKIE, refreshCookie.toString());

            return ResponseEntity.ok(Map.of("message", "Login successful"));
        } catch(Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                "message",
                e.getMessage()
            ));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response, HttpServletRequest request) {
        Map<String, String> tokens = jwtUtil.extractTokensFromCookie(request);
        String email = profileService.getCurrentProfile().getEmail();
        if (tokens.get("access_token") != null) {
            String jti = jwtUtil.extractJti(tokens.get("access_token"));
            jwtTokenStore.revokeToken(jti, email);
        }

        if (tokens.get("refresh_token") != null) {
            String jti = jwtUtil.extractJti(tokens.get("refresh_token"));
            jwtTokenStore.revokeToken(jti, email);
        }

        // Ghi đè cookie access_token bằng cookie rỗng, hết hạn ngay lập tức
        ResponseCookie accessExpired = ResponseCookie.from("access_token", "")
                .httpOnly(true)
                .secure(false) // chỉ bật nếu bạn đang chạy HTTPS
                .path("/")
                .sameSite("Lax")
                .maxAge(0) // hết hạn ngay lập tức
                .build();

        ResponseCookie refreshExpired = ResponseCookie.from("refresh_token", "")
                .httpOnly(true)
                .secure(false) // chỉ bật nếu bạn đang chạy HTTPS
                .path("/")
                .sameSite("Lax")
                .maxAge(0) // hết hạn ngay lập tức
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, accessExpired.toString());
        response.addHeader(HttpHeaders.SET_COOKIE, refreshExpired.toString());
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = jwtUtil.extractTokenFromCookie(request, "refresh_token");
        if (refreshToken == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Missing refresh token"));
        }

        // ✅ 1. Kiểm tra token hợp lệ
        String email = jwtUtil.extractUsername(refreshToken);
        String jti = jwtUtil.extractJti(refreshToken);
        if (!jwtUtil.validateRefreshToken(refreshToken) || !jwtTokenStore.isTokenValid(jti, email)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid or revoked refresh token"));
        }

        // ✅ 2. Sinh access token mới
        String newAccessToken = jwtUtil.generateToken(email, "access");
        String newAccessJti = jwtUtil.extractJti(newAccessToken);
        jwtTokenStore.storeToken(newAccessJti, jwtUtil.getRemainingExpirationMillis(newAccessToken), email); // TTL 1h

        // ✅ 3. Ghi đè cookie access token cũ
        ResponseCookie accessCookie = ResponseCookie.from("access_token", newAccessToken)
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path("/")
                .maxAge(24 * 60 * 60)
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, accessCookie.toString());

        return ResponseEntity.ok(Map.of("message", "Refresh access token successful"));
    }

    @GetMapping("/me")
    public ResponseEntity<ProfileDTO> getProfile() {
        ProfileDTO profile = profileService.getPublicProfile(null);
        return ResponseEntity.ok(profile);
    }

    @PatchMapping("/edit")
    public ResponseEntity<ProfileDTO> editProfile(@RequestBody ProfileDTO profileDTO) {
        ProfileDTO updatedProfile = profileService.editProfile(profileDTO);
        return ResponseEntity.ok(updatedProfile);
    }

    @PostMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(@Valid @RequestBody ChangePasswordDTO dto) {
        profileService.changePassword(dto);
        return ResponseEntity.ok(Map.of("message", "Password changed and all sessions invalidated"));
    }
}
