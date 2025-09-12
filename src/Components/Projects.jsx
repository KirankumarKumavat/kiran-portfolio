import React from "react";
import { Container, Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";
import { motion } from "framer-motion";
import SignUp from '../../src/assets/SignUp.png';
import Loginscreen from '../../src/assets/Loginscreen.jpg';



const projects = [
  {
    name: "Leva App",
    image: "/assets/project-leva.png",
    description: "Implemented Google, Apple & Facebook Auth; Full UI & API integration.",
  },
  {
    name: "Gift-Shopping App",
    image: "/assets/project-gift.png",
    description: "Worked on push notifications and published to Play/App Store.",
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
    <Container id="Projects" sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Typography variant="h3" align="center" sx={{ fontFamily: "serif", mb: 8 }}>
          MY WORKS
        </Typography>

        <Grid container spacing={4}>
          {projects.map((proj, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card data-aos="zoom-in" sx={{ bgcolor: "#2c2c2c", color: "#fff", height: "100%" }}>
                <CardMedia component="img" height="600" width="500" image={proj.image} alt={proj.name} />
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {proj.name}
                  </Typography>
                  <Typography variant="body2" color="gray">
                    {proj.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Container>
  );
}
