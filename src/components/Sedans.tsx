import { Avatar, Button, Card } from "@chakra-ui/react";
import sedan from "../assets/images/icon-sedans.svg";
import "@fontsource/lexend-deca/400.css";
import "@fontsource/big-shoulders-display/700.css";

const Sedans = () => {
  return (
    <Card.Root
      backgroundColor="#e38826"
      height="100%"
      border="none"
      borderRadius={{
        base: "10px 10px 0 0",
        md: "10px 10px 0 0",
        lg: "10px 0 0 10px ",
        xl: "10px 0 0 10px ",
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
          <Avatar.Image src={sedan} width="25%" />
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
          SEDANS
        </Card.Title>
        <Card.Description
          color="hsla(0, 0%, 100%, 0.75)"
          fontFamily="'Lexend Deca', sans-serif"
          fontWeight="400"
          fontSize={{ base: "0.9rem", md: "1rem", lg: "1rem", xl: "1.3rem" }}
        >
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </Card.Description>
      </Card.Body>
      <Card.Footer>
        <Button
          backgroundColor="#f2f2f2"
          color="#e38826"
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
            backgroundColor: "#e38826",
            color: "#f2f2f2",
            borderColor: "#f2f2f2",
            borderWidth:'2px'
          }}
        >
          Learn More
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};

export default Sedans;
