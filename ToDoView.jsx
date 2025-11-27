import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Table,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function ToDoView() {
  const navigate = useNavigate();
  const location = useLocation();
  // useLocation() is a hook provided by package react-router-dom which
  // enables us to extract the received data from useNavigate()

  function goToApp() {
    navigate("/");
  }

  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );
  // created a useState variable such that after navigating to the view page
  // the length of the array is greater than 0 then keep the initial value as the received array

  return (
    <Container className="w-50">
      <Card>
        <CardHeader className="d-flex align-items-center">
          <Button
            className="btn-sm btn-warning bi-arrow-left me-3"
            onClick={goToApp}
          ></Button>
          <h1>
            {/*condition ? true output : false output*/}
            {12 > 10 ? <p>Hello</p> : <p>Hai</p>}
            View Tasks Here <sup>{tasks.length}</sup>
          </h1>
        </CardHeader>

        <CardBody>
          <Table striped bordered responsive hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Task</th>
                <th style={{ width: "170px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Drink Water</td>
                <td className="d-flex justify-content-between">
                  <Button className="btn-warning bi-circle btn-sm"></Button>
                  <Button className="bi-pencil btn-sm"></Button>
                  <Button className="btn-danger bi-trash btn-sm"></Button>
                </td>
              </tr>
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </Container>
  );
}

export default ToDoView;
