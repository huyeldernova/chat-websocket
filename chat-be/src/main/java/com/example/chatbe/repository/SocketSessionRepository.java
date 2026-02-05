package com.example.chatbe.repository;

import com.example.chatbe.entity.SocketSession;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SocketSessionRepository extends CrudRepository<SocketSession, String> {

}
