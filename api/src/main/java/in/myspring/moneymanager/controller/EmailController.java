package in.myspring.moneymanager.controller;

import java.io.ByteArrayOutputStream;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import in.myspring.moneymanager.entity.ProfileEntity;
import in.myspring.moneymanager.service.EmailService;
import in.myspring.moneymanager.service.ExcelService;
import in.myspring.moneymanager.service.ExpenseService;
import in.myspring.moneymanager.service.IncomeService;
import in.myspring.moneymanager.service.ProfileService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/email")
public class EmailController {
    
    private final EmailService emailService;
    private final ProfileService profileService;
    private final IncomeService incomeService;
    private final ExpenseService expenseService;
    private final ExcelService excelService;

    @GetMapping("income-excel")
    public ResponseEntity<Void> sendEmailIncomeExcel() {
        ProfileEntity profileEntity = profileService.getCurrentProfile();
        ByteArrayOutputStream os = new ByteArrayOutputStream();
        try {
            excelService.writeIncomesToExcel(os, incomeService.getCurrentMonthIncomesForCurrentUser());
            emailService.sendEmailWithAttachment(
                            profileEntity.getEmail(),
                            "Your Income Report",
                            "Please find the attached excel file",
                            os.toByteArray(),
                            "income.xlsx"
                        );
        } catch (Exception e) {
            e.printStackTrace();
        }
        return ResponseEntity.ok(null);
        
    }

    @GetMapping("expense-excel")
    public ResponseEntity<Void> sendEmailExpenseExcel() {
        ProfileEntity profileEntity = profileService.getCurrentProfile();
        ByteArrayOutputStream os = new ByteArrayOutputStream();
        try {
            excelService.writeExpensesToExcel(os, expenseService.getCurrentMonthExpensesForCurrentUser());
            emailService.sendEmailWithAttachment(
                            profileEntity.getEmail(),
                            "Your Expense Report",
                            "Please find the attached excel file",
                            os.toByteArray(),
                            "expense.xlsx"
                        );
        } catch (Exception e) {
            e.printStackTrace();
        }
        return ResponseEntity.ok(null);
        
    }

}
