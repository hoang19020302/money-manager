package in.myspring.moneymanager.service.store;

import java.util.Set;
import java.util.concurrent.TimeUnit;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JwtTokenStore {
    private final RedisTemplate<String, Object> redisTemplate;

    private String key(String jti, String email) {
        return "jwt:user:" + email + ":" + jti;
    }

    public void storeToken(String jti, long ttlMillis, String email) {
        redisTemplate.opsForValue().set(key(jti, email), true, ttlMillis, TimeUnit.MILLISECONDS);
    }

    public boolean isTokenValid(String jti, String email) {
        Boolean exists = redisTemplate.hasKey(key(jti, email));
        return Boolean.TRUE.equals(exists);
    }

    public void revokeToken(String jti, String email) {
        redisTemplate.delete(key(jti, email));
    }

    public void revokeAllForUser(String email) {
        Set<String> keys = redisTemplate.keys("jwt:user:" + email + ":*");
        if (keys != null && !keys.isEmpty()) {
            redisTemplate.delete(keys);
        }
    }
}
