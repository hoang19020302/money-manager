package in.myspring.moneymanager.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmailJobDTO {
    private String to;
    private String subject;
    private String body;

    @Builder.Default
    private byte[] attachment = null;

    @Builder.Default
    private String fileName = null;

    @Builder.Default
    private int retryCount = 0;
}
