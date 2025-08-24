import React from "react";
import Card from "react-bootstrap/Card";
import { Button } from "react-bootstrap";


function UserCard({ data, del }) {
  
  return (
    <div>
      <Card className="border border-secondary">
        <Card.Body>
          {data.name}
          <Button varient="warning" onClick={() => del(data.id)}>
            {""}
            delete
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}
export default UserCard;
