import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  withStyles,
  Typography,
  IconButton
} from "@material-ui/core";
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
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
    '&:focus, &:hover': {
      outline: '3px solid #003366',
      outlineOffset: '2px',
      textDecoration: 'underline',
    },
  },
  paper: {
    display: "flex",
    alignItems: 'center',
    padding: theme.spacing(2),
    width: "100%",
    height: "100%",
    backgroundColor: "#15DB95",
    color: "#0D19A3",
  },
  accordion: {
    border: "none",
    backgroundColor: "#15DB95",
    color: "#0D19A3",
    boxShadow: 'none',
  },
  accordionSummary: {
    '& .MuiAccordionSummary-content': {
      alignItems: 'center',
    },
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
        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <Accordion
            expanded={expanded === 'panel1'}
            onChange={this.handleChange('panel1')}
            className={classes.accordion}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon aria-hidden="true" />}
              aria-controls="panel1-content"
              id="panel1-header"
              aria-expanded={expanded === 'panel1'}
              className={classes.accordionSummary}
            >
              <Typography variant="h4">TOP 10</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/10/buy"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Buy"
              >
                <Typography variant="h6">BUY</Typography>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/10/sell"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Sell"
              >
                <Typography variant="h6">SELL</Typography>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <Accordion
            expanded={expanded === 'panel2'}
            onChange={this.handleChange('panel2')}
            className={classes.accordion}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon aria-hidden="true" />}
              aria-controls="panel2-content"
              id="panel2-header"
              aria-expanded={expanded === 'panel2'}
              className={classes.accordionSummary}
            >
              <Typography variant="h4">TOP 30</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/30/buy"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Buy"
              >
                <Typography variant="h6">BUY</Typography>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/30/sell"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Sell"
              >
                <Typography variant="h6">SELL</Typography>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper elevation={0} className={classes.paper} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/sectors"
            className={classes.link}
            activeClassName="active"
            aria-label="Sectors"
          >
            <Typography variant="h4">SECTORS</Typography>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/sp500"
            className={classes.link}
            activeClassName="active"
            aria-label="S and P 500"
          >
            <Typography variant="h4">S AND P 500</Typography>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/revenue"
            className={classes.link}
            activeClassName="active"
            aria-label="Top Revenue"
          >
            <Typography variant="h4">TOP REVENUE</Typography>
          </NavLink>
        </Paper>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SideBar);
