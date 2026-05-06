import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  withStyles,
  Typography,
} from "@material-ui/core";
import React from "react";
import { NavLink } from "react-router-dom";

const styles = (theme) => ({
  root: {
    width: "100%",
  },
  heading: {
    fontSize: theme.typography.pxToRem(15),
    fontWeight: theme.typography.fontWeightRegular,
  },
  link: {
    textDecoration: "none",
    color: "#0D19A3",
    '&:focus-visible': {
      outline: '3px solid #003366',
      outlineOffset: '2px',
    },
  },
  paper: {
    display: "flex",
    "& > *": {
      padding: theme.spacing(2),
      width: "100%",
      height: "100%",
    },
    backgroundColor: "#15DB95",
    color: "#003366", // improved contrast
  },
  accordion: {
    border: "none",
    backgroundColor: "#15DB95",
    color: "#003366", // improved contrast
  },
  accordionSummaryContent: {
    display: 'flex',
    alignItems: 'center',
  },
});

class SideBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount = () => {
    console.log("Sidebar");
  };

  render() {
    const { classes } = this.props;
    return (
      <div style={{ backgroundColor: "#15DB95", height: "100%" }}>
        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <Accordion className={classes.accordion}>
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{ content: classes.accordionSummaryContent }}
            >
              <Typography variant="h4">TOP 10</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/10/buy" }}
                className={classes.link}
                aria-label="Top 10 Buy stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">Buy</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/10/sell" }}
                className={classes.link}
                aria-label="Top 10 Sell stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">Sell</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper className={classes.paper} elevation={0}>
          <Accordion className={classes.accordion}>
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel2a-content"
              id="panel2a-header"
              classes={{ content: classes.accordionSummaryContent }}
            >
              <Typography variant="h4">TOP 30</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/30/buy" }}
                className={classes.link}
                aria-label="Top 30 Buy stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">Buy</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/30/sell" }}
                className={classes.link}
                aria-label="Top 30 Sell stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">Sell</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper elevation={0} className={classes.paper}>
          <NavLink
            to={{ pathname: "/sectors" }}
            className={classes.link}
            aria-label="Sectors overview"
          >
            <Paper elevation={0} className={classes.paper} tabIndex={-1}>
              <Typography variant="h4">Sectors</Typography>
            </Paper>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0}>
          <NavLink
            to={{ pathname: "/sp500" }}
            className={classes.link}
            aria-label="S and P 500 overview"
          >
            <Paper elevation={0} className={classes.paper} tabIndex={-1}>
              <Typography variant="h4">S and P 500</Typography>
            </Paper>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0}>
          <NavLink
            to={{ pathname: "/revenue" }}
            className={classes.link}
            aria-label="Top revenue overview"
          >
            <Paper elevation={0} className={classes.paper} tabIndex={-1}>
              <Typography variant="h4">Top Revenue</Typography>
            </Paper>
          </NavLink>
        </Paper>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SideBar);
