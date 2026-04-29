package com.example.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ReviewRequest {
    @NotBlank(message = "Review is required")
    private String review;

    @NotNull(message = "Book ID is required")
    private Integer bookId;
}
