import React from "react";
import { Container, Typography, Box, IconButton } from "@mui/material";
import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <Box
      id="Contact"
      sx={{
        width: "100%",
        minHeight: "60vh",
        bgcolor: "linear-gradient(135deg, #232526 0%, #414345 100%)",
        py: { xs: 6, md: 10 },
        px: { xs: 1, sm: 2, md: 0 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ width: "100%" }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontFamily: "serif",
            mb: 3,
            letterSpacing: 2,
            color: "white",
            textShadow: "0 4px 24px #000a",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          Contact Me
        </Typography>
        <Typography
          align="center"
          sx={{
            fontSize: { xs: 16, md: 20 },
            mb: 3,
            color: "rgba(255,255,255,0.85)",
            fontWeight: 500,
            letterSpacing: 1,
          }}
        >
          Email:{" "}
          <a
            href="mailto:kumavatkiran15@gmail.com"
            style={{ color: "#00e6d8", textDecoration: "none" }}
          >
            kumavatkiran15@gmail.com
          </a>{" "}
          | Phone:{" "}
          <a
            href="tel:+919157190949"
            style={{ color: "#00e6d8", textDecoration: "none" }}
          >
            +91 9157190949
          </a>
        </Typography>
        <Box
          sx={{
            textAlign: "center",
            mt: 2,
            mb: 4,
            display: "flex",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <motion.div
            whileHover={{ scale: 1.15, boxShadow: "0 4px 24px #00e6d855" }}
            whileTap={{ scale: 0.95 }}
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
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.15, boxShadow: "0 4px 24px #00e6d855" }}
            whileTap={{ scale: 0.95 }}
          >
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
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.15, boxShadow: "0 4px 24px #00e6d855" }}
            whileTap={{ scale: 0.95 }}
          >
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

        <Typography
          align="center"
          sx={{
            mt: 6,
            fontSize: 14,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: 1,
          }}
        >
          © {new Date().getFullYear()} Kiran Kumar. All rights reserved.
        </Typography>
      </motion.div>
    </Box>
  );
}
