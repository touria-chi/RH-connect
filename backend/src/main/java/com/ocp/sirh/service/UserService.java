package com.ocp.sirh.service;

import com.ocp.sirh.dto.request.CreateUserRequest;
import com.ocp.sirh.dto.request.UpdateUserRequest;
import com.ocp.sirh.dto.response.UserCreatedResponse;
import com.ocp.sirh.dto.response.UserResponse;
import com.ocp.sirh.entity.User;
import com.ocp.sirh.exception.ResourceNotFoundException;
import com.ocp.sirh.repository.UserRepository;
import com.ocp.sirh.security.PasswordGeneratorUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final PasswordGeneratorUtil passwordGeneratorUtil;

    public UserCreatedResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Un compte existe déjà avec cet email");
        }

        String tempPassword = passwordGeneratorUtil.generateTemporaryPassword();

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(tempPassword))
                .role(request.getRole())
                .mustChangePassword(true)
                .build();

        userRepository.save(user);

        return UserCreatedResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .temporaryPassword(tempPassword)
                .role(user.getRole().name())
                .build();
    }

    public List<UserResponse> listUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public UserResponse getUser(Long id) {
        return toResponse(findUserOrThrow(id));
    }

    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        User user = findUserOrThrow(id);
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setRole(request.getRole());
        userRepository.save(user);
        return toResponse(user);
    }

    public void deactivateUser(Long id) {
        User user = findUserOrThrow(id);
        user.setActive(false);
        userRepository.save(user);
    }

    public void activateUser(Long id) {
        User user = findUserOrThrow(id);
        user.setActive(true);
        userRepository.save(user);
    }

    private User findUserOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));
    }

    private UserResponse toResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .active(user.isActive())
                .mustChangePassword(user.isMustChangePassword())
                .build();
    }
}