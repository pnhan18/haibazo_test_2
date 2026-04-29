package com.example.backend.controller;

import com.example.backend.common.response.ApiResponse;
import com.example.backend.dto.request.AuthorRequest;
import com.example.backend.dto.response.AuthorResponse;
import com.example.backend.dto.response.PageResponse;
import com.example.backend.entity.Author;
import com.example.backend.service.AuthorService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/authors")
public class AuthorController {
    private final AuthorService authorService;

    public AuthorController(AuthorService authorService) {
        this.authorService = authorService;
    }

    @GetMapping
    public ApiResponse<PageResponse<AuthorResponse>> findAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        size = Math.min(size, 10);
        Page<Author> authorPage = authorService.findAll(PageRequest.of(page, size));
        List<AuthorResponse> content = authorPage.getContent().stream()
                .map(author -> new AuthorResponse(author.getId(), author.getName()))
                .toList();
        PageResponse<AuthorResponse> response = new PageResponse<>(
                content, authorPage.getNumber(), authorPage.getSize(),
                authorPage.getTotalElements(), authorPage.getTotalPages());
        return ApiResponse.success(response);
    }

    @PostMapping
    public ApiResponse<AuthorResponse> create(@Valid @RequestBody AuthorRequest request) {
        Author newAuthor = authorService.create(request.getName());
        AuthorResponse response = new AuthorResponse(newAuthor.getId(), newAuthor.getName());
        return ApiResponse.created(response);
    }

    @PutMapping("/{id}")
    public ApiResponse<AuthorResponse> update(@PathVariable Integer id, @Valid @RequestBody AuthorRequest request) {
        Author updatedAuthor = authorService.update(id, request.getName());
        AuthorResponse response = new AuthorResponse(updatedAuthor.getId(), updatedAuthor.getName());
        return ApiResponse.success(response);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Integer id) {
        authorService.delete(id);
        return ApiResponse.success(null);
    }
}
