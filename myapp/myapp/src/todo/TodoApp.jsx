import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
} from "../slice/todoSlice";
import {
  Button,
  Form,
  InputGroup,
  ListGroup,
  Container,
  Card,
} from "react-bootstrap";
import { PlusLg, Check2Square, Pencil, Trash } from "react-bootstrap-icons";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export function TodoApp() {
  const [name, setName] = useState("");

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  // ➕ Add a new todo
  const handleAddTodo = () => {
    if (name.trim()) {
      dispatch(addTodo(name));
      setName("");
      MySwal.fire({
        icon: "success",
        title: "Added!",
        text: "Your new task has been added.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  //  Edit  todo with SweetAlert boxx
  const handleEdit = (todo) => {
    MySwal.fire({
      title: "Edit Todo",
      input: "text",
      inputValue: todo.text,
      showCancelButton: true,
      confirmButtonText: "Save",
      cancelButtonText: "Cancel",
      inputValidator: (value) => {
        if (!value) {
          return "Task name cannot be empty!";
        }
      },
    }).then((result) => {
      if (result.isConfirmed && result.value.trim()) {
        dispatch(updateTodo({ id: todo.id, newText: result.value.trim() }));
        MySwal.fire("Updated!", "Your task has been updated.", "success");
      }
    });
  };

  // Delete with confirmation and swweet alrt
  const handleDelete = (id) => {
    MySwal.fire({
      title: "Are you sure?",
      text: "This task will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "rgba(51, 68, 221, 1)",
      cancelButtonColor: "#5f0a0eff",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteTodo(id));
        MySwal.fire("Deleted!", "Your task has been removed.", "success");
      }
    });
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-lg border-0 rounded-4 todo-card">
        <Card.Body>
          <h3 className="mb-4 text-center todo-header">✨ Todo Manager</h3>

          <InputGroup className="mb-4">
            <Form.Control
              placeholder="✍️ Write your anything name ot somthing ..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
              className="todo-input"
            />
            <Button
              variant="success"
              onClick={handleAddTodo}
              className="todo-add-btn"
            >
              <PlusLg /> Add
            </Button>
          </InputGroup>

          <ListGroup variant="flush">
            {todos.map((todo) => (
              <ListGroup.Item
                key={todo.id}
                className={`d-flex justify-content-between align-items-center px-3 py-2 mb-2 todo-item ${
                  todo.completed ? "todo-completed" : ""
                }`}
              >
                <span
                  style={{ cursor: "pointer", flexGrow: 1 }}
                  onClick={() => dispatch(toggleTodo(todo.id))}
                >
                  {todo.text}
                </span>
                <div>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2 todo-action-btn"
                    onClick={() => handleEdit(todo)}
                  >
                    <Pencil /> Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="todo-action-btn"
                    onClick={() => handleDelete(todo.id)}
                  >
                    <Trash /> Delete
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
}
