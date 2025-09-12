import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const sections = ["Home", "Education", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppBar position="fixed" sx={{ bgcolor: "#2c2c2c" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: "monospace" }}>
          Kiran Kumar
        </Typography>
        <Box>
          {sections.map((section) => (
            <Button
              key={section}
              color="inherit"
              sx={{ fontFamily: "monospace" }}
              onClick={() => scrollToSection(section)}
            >
              {section}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
