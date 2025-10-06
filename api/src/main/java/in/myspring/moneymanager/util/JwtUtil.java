package in.myspring.moneymanager.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Value;
//import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String secret; // bí mật, ví dụ: "mysecretkeymysecretkeymysecretkey"

    @Value("${jwt.expiration}")
    private long expiration; // thời gian sống (ms), ví dụ: 3600000 = 1h

    private Key getSigningKey() {
        // Chuyển secret sang key dùng để ký
        byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(String email, String type) {
        Date now = new Date();

        // access token: 1h, refresh token: 7 ngày (ví dụ)
        long accessExpiryMillis = expiration;               // ví dụ 3600_000 (1h)
        long refreshExpiryMillis = expiration * 7 * 30;     // ví dụ 604800_000 = 7 ngày

        Date expiryDate = new Date(now.getTime() +
            ("refresh".equals(type) ? refreshExpiryMillis : accessExpiryMillis)
        );

        return Jwts.builder()
                .setHeaderParam("typ", "JWT")
                .setHeaderParam("alg", "HS256")
                .setSubject(email)           // lưu email vào payload)
                // .claim("roles", userDetails.getAuthorities().stream()
                //     .map(GrantedAuthority::getAuthority)
                //     .toList())
                .claim("type", type)
                .setId(UUID.randomUUID().toString())
                .setIssuedAt(now)            // thời điểm tạo
                .setExpiration(expiryDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public long getRemainingExpirationMillis(String token) {
        Date exp = extractAllClaims(token).getExpiration();
        long remaining = exp.getTime() - System.currentTimeMillis();
        return Math.max(remaining, 0);
    }

    public String extractType(String token) {
        return extractAllClaims(token).get("type", String.class);
    }

    public String extractJti(String token) {
        return extractAllClaims(token).getId();
    }

    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }

    // public List<String> extractRoles(String token) {
    //     return extractAllClaims(token).get("roles", List.class);
    // }

    public boolean validateToken(String token, UserDetails userDetails) {
        try {
            String username = extractUsername(token);
            return (username.equals(userDetails.getUsername()) && !isTokenExpired(token)) && isAccessToken(token);
        } catch (Exception e) {
            return false;
        }
    }

    // Validate refresh token
    public boolean validateRefreshToken(String token) {
        try {
            String type = extractType(token);
            return "refresh".equalsIgnoreCase(type) && !isTokenExpired(token);
        } catch (Exception e) {
            return false;
        }
    }

    // Check token expiration
    private boolean isTokenExpired(String token) {
        Date expirationDate = extractAllClaims(token).getExpiration();
        return expirationDate.before(new Date());
    }

    // Check type of token
    private boolean isAccessToken(String token) {
        String type = extractType(token);

        if ("access".equalsIgnoreCase(type)) {
            return true;
        }

        if ("refresh".equalsIgnoreCase(type)) {
            throw new IllegalStateException("Provided token is a refresh token. Use access token for this request.");
        }

        throw new IllegalArgumentException("Invalid token type: " + type);
    }

    // Get access token and refresh token from cookie
    public Map<String, String> extractTokensFromCookie(HttpServletRequest request) {
        Map<String, String> tokens = new HashMap<>();
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("access_token".equals(cookie.getName())) {
                    tokens.put("access_token", cookie.getValue());
                }
                if ("refresh_token".equals(cookie.getName())) {
                    tokens.put("refresh_token", cookie.getValue());
                }
            }
        }
        return tokens;
    }

    // Get token from cookie
    public String extractTokenFromCookie(HttpServletRequest request, String cookieName) {
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if (cookieName.equals(cookie.getName())) {
                    return cookie.getValue();
                }
            }
        }
        return null;
    }
}
