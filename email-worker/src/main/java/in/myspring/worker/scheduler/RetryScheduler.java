package in.myspring.worker.scheduler;

import in.myspring.worker.model.EmailJobModel;
import in.myspring.worker.service.EmailQueueProducer;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class RetryScheduler {
    private static final String RETRY_QUEUE = "email_retry";
    private final RedisTemplate<String, Object> redisTemplate;
    private final EmailQueueProducer producer;

    @Scheduled(fixedDelay = 300000) // 5 phút retry lại job fail
    public void retryFailedJobs() {
        System.out.println("🔁 Checking retry queue...");
        EmailJobModel job;
        while ((job = (EmailJobModel) redisTemplate.opsForList().leftPop(RETRY_QUEUE)) != null) {
            producer.enqueue(job);
        }
    }
}
