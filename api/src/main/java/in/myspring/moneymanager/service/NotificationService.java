package in.myspring.moneymanager.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import in.myspring.moneymanager.dto.ExpenseDTO;
import in.myspring.moneymanager.entity.ProfileEntity;
import in.myspring.moneymanager.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {
    
    @Value("${money.manager.frontend.url}")
    private String frontendUrl;

    private final ProfileRepository profileRepository;
    private final EmailService emailService;
    private final ExpenseService expenseService;

    @Scheduled(cron = "0 0 22 * * *", zone = "IST")
    public void sendDailyIncomeExpenseReminder() {
        log.info("Job started: sendDailyIncomeExpenseReminder()");
        List<ProfileEntity> profiles = profileRepository.findAll();
        for (ProfileEntity profile : profiles) {
            String body = """
                    Hi %s,<br><br>
                    This is a friendly reminder to add your income and expenses for today in Money Manager.<br><br>
                    <a href='%s' style='display:inline-block;padding:10px 20px;background-color:#4CAF50;color:#ffffff;
                    text-decoration:none;border-radius:5px;'>Go to Dashboard</a>
                    <br><br>Best regards,<br>Money Manager Team
                    """.formatted(profile.getFullName(), frontendUrl);
            emailService.sendEmail(profile.getEmail(), "Daily Income and Expense Reminder", body);
        }
        log.info("Job completed: sendDailyIncomeExpenseReminder()");   
    } 

    @Scheduled(cron = "0 0 23 * * *", zone = "IST")
    public void sendDailyExpenseSummary() {
        log.info("Job started: sendDailyExpenseSummary()");
        List<ProfileEntity> profiles = profileRepository.findAll();
        for (ProfileEntity profile : profiles) {
            List<ExpenseDTO> todaysExpenses = expenseService.getExpensesForUserOnDate(profile.getId(), LocalDate.now());
            if (!todaysExpenses.isEmpty()) {
                StringBuilder table = new StringBuilder();
                table.append("<table style='border-collapse: collapse; width: 100%;'>");
                table.append("<tr style='background-color: #4CAF50; color: white;'><th style='border: 1px solid #ddd; padding: 8px;'>S.NO</th><th style='border: 1px solid #ddd; padding: 8px;'>Name</th><th style='border: 1px solid #ddd; padding: 8px;'>Amount</th><th style='border: 1px solid #ddd; padding: 8px;'>Category</th><th style='border: 1px solid #ddd; padding: 8px;'>Date</th></tr>");
                int i = 1;
                for (ExpenseDTO expense : todaysExpenses) {
                    table.append("<tr>");
                    table.append("<td style='border: 1px solid #ddd; padding: 8px;'>").append(i++).append("</td>");
                    table.append("<td style='border: 1px solid #ddd; padding: 8px;'>").append(expense.getName()).append("</td>");
                    table.append("<td style='border: 1px solid #ddd; padding: 8px;'>").append(expense.getAmount()).append("</td>");
                    table.append("<td style='border: 1px solid #ddd; padding: 8px;'>").append(expense.getCategoryId() != null ? expense.getCategoryName() : "N/A").append("</td>");
                    table.append("<td style='border: 1px solid #ddd; padding: 8px;'>").append(expense.getDate()).append("</td>");
                    table.append("</tr>");
                    i++;
                }
                table.append("</table>");
                String body = "Hi " + profile.getFullName() + ",<br/><br/> Here is your daily expense summary for today:<br/><br/>" + table + "<br/><br/>Best regards,<br/>Money Manager Team";
                emailService.sendEmail(profile.getEmail(), "Daily Expense Summary", body);
            }
        }
        log.info("Job completed: sendDailyExpenseSummary()");
    }
}
