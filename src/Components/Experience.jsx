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
    <Container id="Experience" sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{ fontFamily: "serif", mb: 8 }}
        >
          MY EXPERIENCE
        </Typography>

        <Grid container spacing={4}>
          {experienceData.map((exp, idx) => (
            <Grid item xs={12} key={idx}>
              <Box
                data-aos="fade-up"
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  bgcolor: "#2c2c2c",
                  p: 3,
                  borderRadius: 2,
                  boxShadow: 3,
                }}
              >
                <Avatar
                  src={exp.logo}
                  alt={exp.company}
                  variant="rounded"
                  sx={{ width: 64, height: 64, mr: 3 }}
                />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {exp.role} @ {exp.company}
                  </Typography>
                  <Typography variant="body2" color="gray">
                    {exp.duration} • {exp.location}
                  </Typography>
                  <List dense>
                    {exp.points.map((point, i) => (
                      <ListItem key={i} sx={{ py: 0 }}>
                        <ListItemText primary={point} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Container>
  );
}
