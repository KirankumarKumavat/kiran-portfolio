import React from "react";
import { Container, Typography } from "@mui/material";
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
  return (
    <Container id="Education" sx={{ py: 10 }}>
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
          MY EDUCATION
        </Typography>

        <Timeline position="alternate">
          <TimelineItem data-aos="fade-right">
            <TimelineOppositeContent color="#ffead3	">
              <Typography variant="h6" fontWeight="bold">
                2020 - 2022
              </Typography>
              <Typography>MCA</Typography>
              <Typography>Sardar Patel University</Typography>
              <Typography>CGPA: 7.72/10</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot color="success" />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography variant="h6" fontWeight="bold">
                Master of Computer Applications
              </Typography>
              <Typography>Anand, Gujarat</Typography>
            </TimelineContent>
          </TimelineItem>

          <TimelineItem data-aos="fade-left">
            <TimelineOppositeContent color="#ffead3	">
              <Typography variant="h6" fontWeight="bold">
                2017 - 2020
              </Typography>
              <Typography>BCA</Typography>
              <Typography>Veer Narmad South Gujarat University</Typography>
              <Typography>CGPA: 6.52/10</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot color="success" />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography variant="h6" fontWeight="bold">
                Bachelor of Computer Applications
              </Typography>
              <Typography>Surat, Gujarat</Typography>
            </TimelineContent>
          </TimelineItem>

          <TimelineItem data-aos="fade-right">
            <TimelineOppositeContent color="#ffead3	">
              <Typography variant="h6" fontWeight="bold">
                2015 - 2017
              </Typography>
              <Typography>High School</Typography>
              <Typography>R.M. & V.M. Desai Vidhyadham School</Typography>
              <Typography>Gujarat Board</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot color="success" />
            </TimelineSeparator>
            <TimelineContent>
              <Typography variant="h6" fontWeight="bold">
                Higher Secondary Education
              </Typography>
              <Typography>Valsad, Gujarat</Typography>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </motion.div>
    </Container>
  );
}
