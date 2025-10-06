package in.myspring.worker.service;

import in.myspring.worker.model.EmailJobModel;
import jakarta.annotation.*;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.mail.javamail.*;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class EmailQueueConsumer {
    private static final String EMAIL_QUEUE = "email_jobs";
    private static final String RETRY_QUEUE = "email_retry";

    private final RedisTemplate<String, Object> redisTemplate;
    private final JavaMailSender mailSender;

    private volatile boolean running = true;

    @PostConstruct
    @Async
    public void processQueue() {
        System.out.println("🚀 Email worker started...");
        while (running) {
            try {
                EmailJobModel job = (EmailJobModel) redisTemplate.opsForList().leftPop(EMAIL_QUEUE, 5, TimeUnit.SECONDS);
                if (job != null) handleJob(job);
            } catch (Exception e) {
                System.err.println("❌ Worker error: " + e.getMessage());
            }
        }
        System.out.println("🟡 Worker stopped gracefully");
    }

    private void handleJob(EmailJobModel job) {
        try {
            sendEmail(job);
            System.out.println("✅ Sent email to " + job.getTo());
        } catch (Exception e) {
            System.err.println("⚠️ Failed to send email to " + job.getTo() + ": " + e.getMessage());
            retryJob(job);
        }
    }

    private void retryJob(EmailJobModel job) {
        if (job.getRetryCount() >= 3) {
            redisTemplate.opsForList().rightPush("email_deadletter", job);
            System.err.println("💀 Job moved to dead-letter queue: " + job.getTo());
        } else {
            job.setRetryCount(job.getRetryCount() + 1);
            redisTemplate.opsForList().rightPush(RETRY_QUEUE, job);
            System.out.println("🔁 Retrying (" + job.getRetryCount() + ") " + job.getTo());
        }
    }

    private void sendEmail(EmailJobModel job) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(job.getTo());
        helper.setSubject(job.getSubject());
        helper.setText(job.getBody(), true);
        mailSender.send(message);
    }

    @PreDestroy
    public void stop() {
        running = false;
    }
}
