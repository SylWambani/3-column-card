import { Avatar, Button, Card } from "@chakra-ui/react";
import lux from "../assets/images/icon-luxury.svg";

const Luxury = () => {
  return (
    <Card.Root
      backgroundColor="#004241"
      height="100%"
      border="none"
      borderRadius={{
        base: "0 0 10px 10px ",
        md: "0 0 10px 10px ",
        lg: "0 10px 10px 0",
        xl: "0 10px 10px 0",
      }}
    >
      <Card.Body>
        <Avatar.Root
          background="none"
          width="90%"
          display="flex"
          justifyContent="left"
          marginBottom="10%"
        >
          <Avatar.Image src={lux} width="25%" />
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
          LUXURY
        </Card.Title>
        <Card.Description
          color="hsla(0, 0%, 100%, 0.75)"
          fontFamily="'Lexend Deca', sans-serif"
          fontWeight="400"
          fontSize={{ base: "0.9rem", md: "1rem", lg: "1rem", xl: "1.3rem" }}
        >
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </Card.Description>
      </Card.Body>
      <Card.Footer>
        <Button
          backgroundColor="#f2f2f2"
          color="#004241"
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
            backgroundColor: "#004241",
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

export default Luxury;
