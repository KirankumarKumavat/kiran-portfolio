import React from "react";
import { Container, Avatar, Typography, Box, IconButton } from "@mui/material";
import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import ProfileKiran from '../../src/assets/ProfileKirancircle.png';

export default function Hero() {
  return (
    <Container
      id="Home"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        pt: 10,
      }}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <Avatar
          src={ProfileKiran} // Place your image correctly here
          sx={{ width: 200, height: 200, mb: 4 }}
        />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
        <Typography variant="h4" sx={{ fontFamily: "monospace", mb: 2, textAlign: "center" }}>
          <Typewriter
            words={[
              "Hi, I am Kiran Kumar",
              "A quick learner coder",
              "Software engineer @ IT Idol Technologies"
            ]}
            loop={0} // use 0 for infinite loop, or 1 to run once
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </Typography>
      </motion.div>


      <Box sx={{ mt: 2 }}>
        <IconButton href="https://github.com/KirankumarKumavat" target="_blank" sx={{ color: "white" }}>
          <GitHub fontSize="large" />
        </IconButton>
        <IconButton href="https://linkedin.com/in/kirankumar-kumavat-1812741aa" target="_blank" sx={{ color: "white" }}>
          <LinkedIn fontSize="large" />
        </IconButton>
        <IconButton href="https://twitter.com/kirankumar9157" target="_blank" sx={{ color: "white" }}>
          <Twitter fontSize="large" />
        </IconButton>
      </Box>
    </Container>
  );
}
