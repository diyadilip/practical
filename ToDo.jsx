import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Form,
  FormControl,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ToDoApp() {
  const [showErorMessage, setShowErorMessage] = useState(false);
  // there is an error message shown above the input field based on this variable
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]); // this array contains the added tasks

  function handleSubmit(event) {
    event.preventDefault();
    // by using the above function call the normal behaviour of the
    // form to submit data and reload the page is prevented
    // console.log(event);
    // event aanu submission of form
    // console.log(event.target);
    // event sambhavikaan kaaranam form aanu
    // console.log(event.target[0]);
    // form il 0 index il ullath input field
    // console.log(event.target[0].value);
    // aa input field il ulla value aanu task
    // console.log("Function has been called!!");
    // console.log(task);
    // console.log([...tasks, task]);
    if (task.length > 2) {
      // add cheyyunna task valid aanu enn check cheyyan vendi ulla code
      setTasks([...tasks, task]);
      // console.log(tasks);
      setTask("");
    } else {
      setShowErorMessage(true);
      setTimeout(() => {
        setShowErorMessage(false);
      }, 3000);
    }
  }

  function handleChange(event) {
    // console.log(event);
    // console.log(event.target);
    // console.log(event.target.value);
    setTask(event.target.value);
  }

  function showTasks() {
    console.log(tasks);
  }

  let user = {
    userName: "Anand",
    userAge: 21,
  };
  const navigate = useNavigate();
  // useNavigate is a hook in react given by react-router-dom package
  // while calling this hook it returns a function(which is stored in a vairable navigate)
  // calling this function enables us to navigate from one path/location****/endpoint to another
  // useNavigate() hook also allows us to transfer data from one endpoint to another
  // in the form of state objects

  function goToView() {
    navigate("/view", {
      state: {
        // abcde: 10,
        // user: user,
        tasks: tasks,
      },
    });
    // location.state.abcde
  }

  return (
    <>
      <Container className="w-50">
        <Card>
          <CardHeader className="d-flex align-items-center justify-content-between">
            <h1 onClick={showTasks}>ToDoApp</h1>
            <Button className="bi-list" onClick={goToView}>
              <sup>{tasks.length}</sup>
            </Button>
          </CardHeader>
          <CardBody>
            {showErorMessage && (
              <span
                style={{ color: "red", fontWeight: "bolder", fontSize: "12px" }}
              >
                Invalid Task!!
              </span>
            )}
            <Form className="btn-group w-100" onSubmit={handleSubmit}>
              <FormControl
                className="btn btn-light text-start"
                placeholder="Enter task to be added"
                name="newTask"
                onChange={handleChange}
                value={task}
                list="taskList"
                autoComplete="off"
              />
              <datalist id="taskList">
                <option value="Drink Water">Drink Water</option>
                <option value="Have Food">Have Food</option>
                <option value="Have Medicine">Have Medicine</option>
                <option value="Wash Car">Wash Car</option>
                <option value="Wash Clothes">Wash Clothes</option>
              </datalist>
              <Button type="submit" className="btn-success">
                +
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </>
  );
}
export default ToDoApp;
