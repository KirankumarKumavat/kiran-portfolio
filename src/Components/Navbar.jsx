import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { motion } from "framer-motion";

const sections = [
  "Home",
  "Education",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setDrawerOpen(false);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "rgba(44,44,44,0.85)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 4px 32px #0004",
        borderBottom: "1.5px solid rgba(255,255,255,0.08)",
        zIndex: 1201,
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 56, sm: 72 } }}>
        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontFamily: "serif",
            fontWeight: 700,
            letterSpacing: 2,
            color: "#00e6d8",
            textShadow: "0 2px 12px #00e6d855",
            cursor: "pointer",
            userSelect: "none",
          }}
          onClick={() => scrollToSection("Home")}
        >
          Kiran Kumar
        </Typography>

        {/* Desktop Nav */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
          {sections.map((section, idx) => (
            <motion.div
              key={section}
              whileHover={{
                scale: 1.08,
                backgroundColor: "#00e6d8",
                color: "#232526",
              }}
              whileTap={{ scale: 0.96 }}
              style={{ borderRadius: 8 }}
            >
              <Button
                color="inherit"
                sx={{
                  fontFamily: "monospace",
                  color: "#fff",
                  px: 2,
                  borderRadius: 2,
                  fontWeight: 600,
                  letterSpacing: 1,
                  transition: "all 0.3s",
                  "&:hover": {
                    bgcolor: "#00e6d8",
                    color: "#232526",
                  },
                }}
                onClick={() => scrollToSection(section)}
              >
                {section}
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* Mobile Nav */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton
            edge="end"
            color="inherit"
            aria-label="menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ color: "#00e6d8" }}
          >
            <MenuIcon fontSize="large" />
          </IconButton>
        </Box>
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: {
              bgcolor: "rgba(44,44,44,0.97)",
              color: "#fff",
              width: 220,
              pt: 2,
              borderTopLeftRadius: 24,
              borderBottomLeftRadius: 24,
              boxShadow: "0 8px 32px #000a",
            },
          }}
        >
          <List>
            {sections.map((section) => (
              <ListItem
                button
                key={section}
                onClick={() => scrollToSection(section)}
                sx={{
                  borderRadius: 2,
                  my: 1,
                  "&:hover": {
                    bgcolor: "#00e6d8",
                    color: "#232526",
                  },
                }}
              >
                <ListItemText
                  primary={section}
                  primaryTypographyProps={{
                    fontFamily: "monospace",
                    fontWeight: 600,
                    fontSize: 18,
                    letterSpacing: 1,
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}
