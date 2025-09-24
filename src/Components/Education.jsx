import React from "react";
import { Container, Typography, Box } from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { motion } from "framer-motion";

export default function Education() {
  const educationData = [
    {
      years: "2020 - 2022",
      degree: "MCA",
      university: "Sardar Patel University",
      cgpa: "CGPA: 7.72/10",
      title: "Master of Computer Applications",
      location: "Anand, Gujarat",
    },
    {
      years: "2017 - 2020",
      degree: "BCA",
      university: "Veer Narmad South Gujarat University",
      cgpa: "CGPA: 6.52/10",
      title: "Bachelor of Computer Applications",
      location: "Surat, Gujarat",
    },
    {
      years: "2015 - 2017",
      degree: "High School",
      university: "R.M. & V.M. Desai Vidhyadham School",
      cgpa: "Gujarat Board",
      title: "Higher Secondary Education",
      location: "Valsad, Gujarat",
    },
  ];

  return (
    <Box
      id="Education"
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
          My Education
        </Typography>

        <Timeline
          position="alternate"
          sx={{
            mt: 4,
            px: { xs: 0, sm: 2, md: 6 },
            "& .MuiTimelineItem-root": {
              minHeight: 120,
            },
          }}
        >
          {educationData.map((edu, idx) => (
            <TimelineItem key={idx}>
              <TimelineOppositeContent
                sx={{
                  flex: 0.25,
                  color: "#ffe6c7",
                  textAlign: {
                    xs: "left",
                    sm: idx % 2 === 0 ? "right" : "left",
                  },
                  fontWeight: 600,
                  fontSize: { xs: 14, sm: 16 },
                  px: { xs: 1, sm: 2 },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.2 }}
                >
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#ffead3", mb: 0.5 }}
                  >
                    {edu.years}
                  </Typography>
                  <Typography sx={{ color: "#fff", fontWeight: 600 }}>
                    {edu.degree}
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
                    {edu.university}
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                    {edu.cgpa}
                  </Typography>
                </motion.div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot
                  color="success"
                  sx={{
                    boxShadow: "0 2px 12px #00e6d8",
                    border: "3px solid #00e6d8",
                    bgcolor: "#232526",
                  }}
                />
                {/* {idx !== educationData.length - 0 && ( */}
                <TimelineConnector sx={{ bgcolor: "#00e6d8", minHeight: 40 }} />
                {/* )} */}
              </TimelineSeparator>
              <TimelineContent sx={{ py: 2 }}>
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.2 }}
                >
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#00e6d8", mb: 0.5 }}
                  >
                    {edu.title}
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
                    {edu.location}
                  </Typography>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </motion.div>
    </Box>
  );
}
