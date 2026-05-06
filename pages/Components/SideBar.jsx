import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  withStyles,
  Typography,
  ButtonBase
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
    display: 'block',
    color: '#0D19A3',
    '&:focus-visible': {
      outline: '3px solid #000',
      outlineOffset: '2px'
    }
  },
  paper: {
    display: "flex",
    "& > *": {
      padding: theme.spacing(2),
      width: "100%",
      height: "100%",
    },
    backgroundColor: "#15DB95",
    color: "#0D19A3",
  },
  accordion: {
    border: "none",
    backgroundColor: "#15DB95",
    color: "#0D19A3",
  },
  accordionSummaryRoot: {
    backgroundColor: "#15DB95",
    color: "#0D19A3",
    '&:focus-visible': {
      outline: '3px solid #000',
      outlineOffset: '2px'
    }
  },
  accordionSummaryContent: {
    margin: 0,
  },
});

class SideBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      expanded: false,
    };
  }

  handleChange = (panel) => (event, isExpanded) => {
    this.setState({ expanded: isExpanded ? panel : false });
  };

  render() {
    const { classes } = this.props;
    const { expanded } = this.state;

    return (
      <div style={{ backgroundColor: "#15DB95", height: "100%" }}>
        <Paper className={classes.paper} elevation={0} component="nav" aria-label="Sidebar navigation">
          <Accordion
            expanded={expanded === 'panel1'}
            onChange={this.handleChange('panel1')}
            className={classes.accordion}
          >
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel1-content"
              id="panel1-header"
              classes={{ root: classes.accordionSummaryRoot, content: classes.accordionSummaryContent }}
              component={ButtonBase}
              tabIndex={0}
            >
              <Typography variant="h4">TOP 10</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/10/buy"
                className={classes.link}
                aria-label="Top 10 Buy stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">BUY</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/10/sell"
                className={classes.link}
                aria-label="Top 10 Sell stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">SELL</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === 'panel2'}
            onChange={this.handleChange('panel2')}
            className={classes.accordion}
          >
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel2-content"
              id="panel2-header"
              classes={{ root: classes.accordionSummaryRoot, content: classes.accordionSummaryContent }}
              component={ButtonBase}
              tabIndex={0}
            >
              <Typography variant="h4">TOP 30</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/30/buy"
                className={classes.link}
                aria-label="Top 30 Buy stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">BUY</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/30/sell"
                className={classes.link}
                aria-label="Top 30 Sell stocks"
              >
                <Paper className={classes.paper} elevation={0} tabIndex={-1}>
                  <Typography variant="h6">SELL</Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>

          <Paper elevation={0} className={classes.paper} component="section">
            <NavLink
              to="/sectors"
              className={classes.link}
              aria-label="Navigate to Sectors"
            >
              <Typography variant="h4">SECTORS</Typography>
            </NavLink>
          </Paper>

          <Paper className={classes.paper} elevation={0} component="section">
            <NavLink
              to="/sp500"
              className={classes.link}
              aria-label="Navigate to S and P 500"
            >
              <Typography variant="h4">S AND P 500</Typography>
            </NavLink>
          </Paper>

          <Paper className={classes.paper} elevation={0} component="section">
            <NavLink
              to="/revenue"
              className={classes.link}
              aria-label="Navigate to Top Revenue"
            >
              <Typography variant="h4">TOP REVENUE</Typography>
            </NavLink>
          </Paper>
        </Paper>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SideBar);
