import "./App.css";
import { Box, Flex, SimpleGrid } from "@chakra-ui/react";
import Sedans from "./components/Sedans";
import Suvs from "./components/Suvs";
import Luxury from "./components/Luxury";

function App() {
  return (
    <Flex
      height={{ base: "100%", md: "100%", lg: "80vh", xl: "80vh" }}
      align="center"
      justify="center"
    >
      <SimpleGrid
        width={{ base: "100%", md: "70%", lg: "100%", xl: "100%" }}
        height="100%"
        spaceY={0}
        overflow="hidden"
      >
        <Flex
          direction={{
            base: "column",
            sm: "column",
            md: "column",
            lg: "row",
            xl: "row",
          }}
          height="100%"
          justifyContent="center"
          alignItems="center"
        >
          <Box
            width={{ base: "100%", md: "100%", lg: "33.3%", xl: "33.3%" }}
            //height={{ base: "33.3%", md: "33.3%", lg: "100%", xl: "100%" }}
            height={{ base: "auto", md: "auto", lg: "100%", xl: "100%" }}
          >
            <Sedans />
          </Box>
          <Box
            width={{ base: "100%", md: "100%", lg: "33.3%", xl: "33.3%" }}
            //height={{ base: "33.3%", md: "33.3%", lg: "100%", xl: "100%" }}
            height={{ base: "auto", md: "auto", lg: "100%", xl: "100%" }}
          >
            <Suvs />
          </Box>
          <Box
            width={{ base: "100%", md: "100%", lg: "33.3%", xl: "33.3%" }}
            //height={{ base: "33.3%", md: "33.3%", lg: "100%", xl: "100%" }}
            height={{ base: "auto", md: "auto", lg: "100%", xl: "100%" }}
          >
            <Luxury />
          </Box>
        </Flex>
      </SimpleGrid>
    </Flex>
  );
}

export default App;
