package com.ocp.sirh.config;

import com.ocp.sirh.entity.User;
import com.ocp.sirh.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User admin = User.builder()
                    .firstName("Admin")
                    .lastName("Système")
                    .email("admin@ocp.com")
                    .password(passwordEncoder.encode("Admin123!"))
                    .role(User.Role.ADMIN)
                    .mustChangePassword(true)
                    .build();

            userRepository.save(admin);
            log.warn("Compte ADMIN par défaut créé : admin@ocp.com / Admin123! — À CHANGER IMMÉDIATEMENT");
        }
    }
}