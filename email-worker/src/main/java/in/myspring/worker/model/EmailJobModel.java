package in.myspring.worker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmailJobModel {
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
