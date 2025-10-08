import { Avatar, Button, Card } from "@chakra-ui/react";
import suv from "../assets/images/icon-suvs.svg";

const Suvs = () => {
  return (
    <Card.Root
      backgroundColor="#006970"
      height="100%"
      border="none"
      borderRadius={0}
    >
      <Card.Body>
        <Avatar.Root
          background="none"
          width="90%"
          display="flex"
          justifyContent="left"
          marginBottom="10%"
        >
          <Avatar.Image src={suv} width="25%" />
        </Avatar.Root>
        <Card.Title
          color="#f2f2f2"
          marginBottom="8%"
          fontFamily="'Big Shoulders Display', sans-serif"
          fontWeight="700"
          fontSize={{
            base: "2.2rem",
            md: "2.5rem",
            lg: "2.5rem",
            xl: "2.8rem",
          }}
        >
          SUVS
        </Card.Title>
        <Card.Description
          color="hsla(0, 0%, 100%, 0.75)"
          fontFamily="'Lexend Deca', sans-serif"
          fontWeight="400"
          fontSize={{ base: "0.9rem", md: "1rem", lg: "1rem", xl: "1.3rem" }}
        >
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </Card.Description>
      </Card.Body>
      <Card.Footer>
        <Button
          backgroundColor="#f2f2f2"
          color="#006970"
          width={{ base: "50%", md: "40%", lg: "45%", xl: "45%" }}
          height="100%"
          borderRadius="25px"
          marginBottom="5%"
          fontSize={{
            base: "0.9rem",
            md: "1rem",
            lg: "1rem",
            xl: "1rem",
          }}
          _hover={{
            cursor: "pointer",
            backgroundColor: "#006970",
            color: "#f2f2f2",
            borderColor: "#f2f2f2",
            borderWidth: "2px",
          }}
        >
          Learn More
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};

export default Suvs;
