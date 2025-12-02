package com.yw.aedes.repository;

import com.yw.aedes.entity.User;
import com.yw.aedes.enums.UserRoleEnum;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * User Repository
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByOpenid(String openid);
    Optional<User> findByNickname(String nickname);
    Page<User> findByRole(String role, Pageable pageable);
    long countByRole(UserRoleEnum role);
}

