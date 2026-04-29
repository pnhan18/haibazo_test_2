package com.example.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ReviewResponse {
    private Integer id;
    private String review;
    private Integer bookId;
    private String bookTitle;
}
