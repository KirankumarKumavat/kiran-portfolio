import React from "react";
import { Container, Avatar, Typography, Box, IconButton } from "@mui/material";
import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import ProfileKiran from "../../src/assets/ProfileKirancircle.png";

export default function Hero() {
  return (
    <Box
      id="Home"
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "linear-gradient(135deg, #232526 0%, #414345 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pt: { xs: 6, md: 10 },
        px: { xs: 1, sm: 2, md: 0 },
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Avatar
          src={ProfileKiran}
          sx={{
            width: { xs: 140, sm: 180, md: 220 },
            height: { xs: 140, sm: 180, md: 220 },
            mb: 4,
            boxShadow: "0 8px 32px #00e6d855",
            border: "4px solid #00e6d8",
            bgcolor: "rgba(44,44,44,0.85)",
          }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        style={{ width: "100%" }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "serif",
            mb: 2,
            color: "white",
            textAlign: "center",
            textShadow: "0 4px 24px #000a",
            fontWeight: 700,
            letterSpacing: 2,
            fontSize: { xs: 28, sm: 36, md: 44 },
          }}
        >
          <Typewriter
            words={[
              "Hi, I am Kiran Kumar",
              "A quick learner coder",
              "Software engineer @ IT Idol Technologies",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        style={{ marginTop: 24, display: "flex", gap: 16 }}
      >
        <IconButton
          href="https://github.com/KirankumarKumavat"
          target="_blank"
          sx={{
            color: "#fff",
            bgcolor: "rgba(44,44,44,0.85)",
            border: "2px solid #00e6d8",
            mx: 1,
            transition: "all 0.3s",
            "&:hover": {
              bgcolor: "#00e6d8",
              color: "#232526",
              boxShadow: "0 4px 24px #00e6d855",
            },
          }}
        >
          <GitHub fontSize="large" />
        </IconButton>
        <IconButton
          href="https://linkedin.com/in/kirankumar-kumavat-1812741aa"
          target="_blank"
          sx={{
            color: "#fff",
            bgcolor: "rgba(44,44,44,0.85)",
            border: "2px solid #00e6d8",
            mx: 1,
            transition: "all 0.3s",
            "&:hover": {
              bgcolor: "#00e6d8",
              color: "#232526",
              boxShadow: "0 4px 24px #00e6d855",
            },
          }}
        >
          <LinkedIn fontSize="large" />
        </IconButton>
        <IconButton
          href="https://twitter.com/kirankumar9157"
          target="_blank"
          sx={{
            color: "#fff",
            bgcolor: "rgba(44,44,44,0.85)",
            border: "2px solid #00e6d8",
            mx: 1,
            transition: "all 0.3s",
            "&:hover": {
              bgcolor: "#00e6d8",
              color: "#232526",
              boxShadow: "0 4px 24px #00e6d855",
            },
          }}
        >
          <Twitter fontSize="large" />
        </IconButton>
      </motion.div>
    </Box>
  );
}
