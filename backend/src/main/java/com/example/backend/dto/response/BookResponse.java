package com.example.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BookResponse {
    private Integer id;
    private String title;
    private Integer authorId;
    private String authorName;
}
