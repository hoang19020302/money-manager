package in.myspring.worker.service;

import in.myspring.worker.model.EmailJobModel;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailQueueProducer {
    private static final String EMAIL_QUEUE = "email_jobs";
    private final RedisTemplate<String, Object> redisTemplate;

    public void enqueue(EmailJobModel job) {
        redisTemplate.opsForList().rightPush(EMAIL_QUEUE, job);
        System.out.println("📨 Enqueued email job to " + job.getTo());
    }
}
