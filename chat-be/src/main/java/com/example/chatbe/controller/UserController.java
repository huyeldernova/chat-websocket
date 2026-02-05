package com.example.chatbe.controller;

import com.example.chatbe.dto.request.CreateUserRequest;
import com.example.chatbe.dto.response.ApiResponse;
import com.example.chatbe.dto.response.CreateUserResponse;
import com.example.chatbe.dto.response.UserDetailResponse;
import com.example.chatbe.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    @PostMapping
    public ApiResponse<CreateUserResponse> createUser(@RequestBody CreateUserRequest request) {
        var result = userService.createUser(request);

        return ApiResponse.<CreateUserResponse>builder()
                .code(HttpStatus.OK.value())
                .message("User created successfully")
                .result(result)
                .build();
    }

    @GetMapping("/search")
    public ApiResponse<List<UserDetailResponse>> searchUsers(@RequestParam("search") String search) {
        var result = userService.getUserLikeByEmailOrUsername(search);

        return ApiResponse.<java.util.List<com.example.chatbe.dto.response.UserDetailResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Search result")
                .result(result)
                .build();
    }

}
