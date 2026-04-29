package com.example.backend.controller;

import com.example.backend.common.response.ApiResponse;
import com.example.backend.dto.request.BookRequest;
import com.example.backend.dto.response.BookResponse;
import com.example.backend.dto.response.PageResponse;
import com.example.backend.entity.Book;
import com.example.backend.service.BookService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {
    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public ApiResponse<PageResponse<BookResponse>> findAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        size = Math.min(size, 10);
        Page<Book> bookPage = bookService.findAll(PageRequest.of(page, size));
        List<BookResponse> content = bookPage.getContent().stream()
                .map(book -> new BookResponse(book.getId(), book.getTitle(), book.getAuthor().getId(), book.getAuthor().getName()))
                .toList();
        PageResponse<BookResponse> response = new PageResponse<>(
                content, bookPage.getNumber(), bookPage.getSize(),
                bookPage.getTotalElements(), bookPage.getTotalPages());
        return ApiResponse.success(response);
    }

    @PostMapping
    public ApiResponse<BookResponse> create(@Valid @RequestBody BookRequest request) {
        Book newBook = bookService.create(request.getTitle(), request.getAuthorId());
        BookResponse response = new BookResponse(newBook.getId(), newBook.getTitle(), newBook.getAuthor().getId(), newBook.getAuthor().getName());
        return ApiResponse.created(response);
    }

    @PutMapping("/{id}")
    public ApiResponse<BookResponse> update(@PathVariable Integer id, @Valid @RequestBody BookRequest request) {
        Book updatedBook = bookService.update(id, request.getTitle());
        BookResponse response = new BookResponse(updatedBook.getId(), updatedBook.getTitle(), updatedBook.getAuthor().getId(), updatedBook.getAuthor().getName());
        return ApiResponse.success(response);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Integer id) {
        bookService.delete(id);
        return ApiResponse.success(null);
    }
}
