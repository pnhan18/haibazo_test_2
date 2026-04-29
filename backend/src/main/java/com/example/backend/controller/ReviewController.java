package com.example.backend.controller;

import com.example.backend.common.response.ApiResponse;
import com.example.backend.dto.request.ReviewRequest;
import com.example.backend.dto.response.PageResponse;
import com.example.backend.dto.response.ReviewResponse;
import com.example.backend.entity.Review;
import com.example.backend.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public ApiResponse<PageResponse<ReviewResponse>> findAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        size = Math.min(size, 10);
        Page<Review> reviewPage = reviewService.findAll(PageRequest.of(page, size));
        List<ReviewResponse> content = reviewPage.getContent().stream()
                .map(review -> new ReviewResponse(review.getId(), review.getReview(), review.getBook().getId(), review.getBook().getTitle()))
                .toList();
        PageResponse<ReviewResponse> response = new PageResponse<>(
                content, reviewPage.getNumber(), reviewPage.getSize(),
                reviewPage.getTotalElements(), reviewPage.getTotalPages());
        return ApiResponse.success(response);
    }

    @PostMapping
    public ApiResponse<ReviewResponse> create(@Valid @RequestBody ReviewRequest request) {
        Review newReview = reviewService.create(request.getReview(), request.getBookId());
        return ApiResponse.created(new ReviewResponse(newReview.getId(), newReview.getReview(), newReview.getBook().getId(), newReview.getBook().getTitle()));
    }

    @PutMapping("/{id}")
    public ApiResponse<ReviewResponse> update(@PathVariable Integer id, @Valid @RequestBody ReviewRequest request) {
        Review updatedReview = reviewService.update(id, request.getReview());
        return ApiResponse.success(new ReviewResponse(updatedReview.getId(), updatedReview.getReview(), updatedReview.getBook().getId(), updatedReview.getBook().getTitle()));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Integer id) {
        reviewService.delete(id);
        return ApiResponse.success(null);
    }
}
