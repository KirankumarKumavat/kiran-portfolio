import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import SignUp from "../../src/assets/SignUp.png";
import Loginscreen from "../../src/assets/Loginscreen.jpg";

const projects = [
  {
    name: "Leva App",
    image: "/assets/project-leva.png",
    description:
      "Implemented Google, Apple & Facebook Auth; Full UI & API integration.",
  },
  {
    name: "Gift-Shopping App",
    image: "/assets/project-gift.png",
    description:
      "Worked on push notifications and published to Play/App Store.",
  },
  {
    name: "Shine App",
    image: SignUp,
    description: "Reward points system integrated with Gift-Shopping App.",
  },
  {
    name: "Superloop",
    image: Loginscreen,
    description: "Animations, UI, Redux, and API Integration.",
  },
  {
    name: "TeleMedicine",
    image: "/assets/project-telemedicine.png",
    description: "Enhanced UI & API for existing features.",
  },
];

export default function Projects() {
  return (
    <Box
      id="Projects"
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "linear-gradient(135deg, #232526 0%, #414345 100%)",
        py: { xs: 6, md: 10 },
        px: { xs: 1, sm: 2, md: 0 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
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
            mb: 4,
            letterSpacing: 2,
            color: "white",
            textShadow: "0 4px 24px #000a",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          My Works
        </Typography>

        <Grid
          container
          spacing={{ xs: 2, sm: 3, md: 4 }}
          justifyContent="center"
          alignItems="stretch"
        >
          {projects.map((proj, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <motion.div
                whileHover={{ scale: 1.04, boxShadow: "0 8px 32px #0006" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ height: "100%" }}
              >
                <Card
                  sx={{
                    bgcolor: "rgba(44,44,44,0.85)",
                    color: "#fff",
                    height: "100%",
                    borderRadius: 5,
                    boxShadow: "0 4px 32px #0004",
                    backdropFilter: "blur(6px)",
                    border: "1.5px solid rgba(255,255,255,0.08)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "box-shadow 0.3s",
                  }}
                  elevation={0}
                >
                  <motion.div
                    initial={{ scale: 1, opacity: 0.8 }}
                    whileHover={{ scale: 1.05, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <CardMedia
                      component="img"
                      image={proj.image}
                      alt={proj.name}
                      sx={{
                        height: { xs: 180, sm: 240, md: 260 },
                        width: "100%",
                        objectFit: "cover",
                        filter: "brightness(0.95) contrast(1.1)",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        transition: "filter 0.3s",
                      }}
                    />
                  </motion.div>
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      p: 3,
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      align="center"
                      sx={{
                        color: "white",
                        mb: 1,
                        letterSpacing: 1,
                        fontSize: { xs: 18, md: 22 },
                      }}
                    >
                      {proj.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      align="center"
                      sx={{
                        color: "rgba(255,255,255,0.7)",
                        fontSize: { xs: 14, md: 16 },
                      }}
                    >
                      {proj.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
}
