import React from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Avatar,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { motion } from "framer-motion";
import Tristate from "../../src/assets/Tristate.jpeg";
import Triveni from "../../src/assets/Triveni.jpeg";
import ItidolTechnology from "../../src/assets/ItidolTechnology.jpeg";

const experienceData = [
  {
    company: "It Idol Technology",
    logo: ItidolTechnology,
    role: "Software Developer",
    duration: "Dec 2023 - Present",
    location: "Valsad",
    points: [
      "Worked on React.js project from scratch.",
      "Built React Native mobile apps with clean UI and navigation.",
    ],
  },
  {
    company: "Triveni Global Software Services",
    logo: Triveni,
    role: "Associate Software Developer",
    duration: "Jul 2023 - Oct 2023",
    location: "Surat",
    points: [
      "Worked on React Native Projects with APIs and Redux integration.",
    ],
  },
  {
    company: "Tristate Technology LLP",
    logo: Tristate,
    role: "Jr Software Developer",
    duration: "Jun 2022 - Jul 2023",
    location: "Ahmedabad",
    points: ["Developed cross-platform apps using React Native and React.js."],
  },
];

export default function Experience() {
  return (
    <Box
      id="Experience"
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
          My Experience
        </Typography>

        <Grid
          container
          spacing={{ xs: 2, sm: 3, md: 4 }}
          justifyContent="center"
          alignItems="stretch"
        >
          {experienceData.map((exp, idx) => (
            <Grid item xs={12} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.2 }}
                style={{ width: "100%" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    bgcolor: "rgba(44,44,44,0.85)",
                    p: { xs: 2, sm: 3 },
                    borderRadius: 4,
                    boxShadow: "0 4px 32px #0004",
                    backdropFilter: "blur(6px)",
                    border: "1.5px solid rgba(255,255,255,0.08)",
                    mb: 2,
                    transition: "box-shadow 0.3s",
                    "&:hover": {
                      boxShadow: "0 8px 32px #0006",
                      transform: "scale(1.02)",
                    },
                  }}
                >
                  <Avatar
                    src={exp.logo}
                    alt={exp.company}
                    variant="rounded"
                    sx={{
                      width: 64,
                      height: 64,
                      mr: { xs: 2, sm: 4 },
                      boxShadow: "0 2px 12px #0007",
                    }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        color: "white",
                        mb: 0.5,
                        fontSize: { xs: 18, md: 22 },
                      }}
                    >
                      {exp.role}{" "}
                      <span style={{ color: "#00e6d8" }}>@ {exp.company}</span>
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}
                    >
                      {exp.duration} • {exp.location}
                    </Typography>
                    <List dense>
                      {exp.points.map((point, i) => (
                        <ListItem
                          key={i}
                          sx={{ py: 0, color: "rgba(255,255,255,0.9)" }}
                        >
                          <ListItemText primary={point} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
}
