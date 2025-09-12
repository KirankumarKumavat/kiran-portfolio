import React from "react";
import { Container, Typography, Box, IconButton } from "@mui/material";
import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <Container id="Contact" sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Typography variant="h3" align="center" sx={{ fontFamily: "serif", mb: 4 }}>
          CONTACT ME
        </Typography>
        <Typography align="center" sx={{ fontSize: 18, mb: 2 }}>
          Email: kumavatkiran15@gmail.com | Phone: +91 9157190949
        </Typography>
        <Box textAlign="center">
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

        <Typography align="center" sx={{ mt: 6, fontSize: 14, color: "gray" }}>
          © {new Date().getFullYear()} Kiran Kumar. All rights reserved.
        </Typography>
      </motion.div>
    </Container>
  );
}
