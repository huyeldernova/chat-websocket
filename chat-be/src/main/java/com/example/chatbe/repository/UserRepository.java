package com.example.chatbe.repository;

import com.example.chatbe.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, String> {
    boolean existsByEmail(String email);
    Optional<User> findByEmail(String email);

    @Query("select u from User u where lower(u.email) like lower(concat('%', :q, '%')) or lower(u.username) like lower(concat('%', :q, '%'))")
    List<User> searchByEmailOrUsername(@Param("q") String q);
}
