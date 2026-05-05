import React from "react";
import { Typography, Grid, Avatar, withStyles, Link } from "@material-ui/core";
import GitHubIcon from "@material-ui/icons/GitHub";
import clsx from "clsx";

const styles = (theme) => ({
  large: {
    width: 50,
    height: 50,
  },
  color: {
    color: "#000000", // Changed to black for better contrast
    backgroundColor: "#15DB95",
  },
  link: {
    outlineOffset: '2px',
    '&:focus-visible': {
      outline: '2px solid #FF8C00',
      outlineOffset: '2px',
    },
  },
});

class About extends React.Component {
  componentDidMount = () => {
    console.log("About");
  };

  render() {
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px",
            margin: "10px",
          }}
        >
          <Typography
            variant="h2"
            style={{
              color: "#0D19A3",
            }}
            align="center"
            component="h1"
          >
            About Us
          </Typography>
          <Typography variant="h3" align="left" component="h2">
            <span style={{ backgroundColor: "#15DB95", color: "#000000", padding: '0 4px' }}>
              Stock Vestor
            </span>{" "}
            is a tool for investors to optimize their returns of the given
            company in midterm investments. This tool considers each stock,
            understands the trend of the stock for short and longer periods,
            evaluates volatility and risk of the stock, assesses the effect of
            market sentiment and corporate actions on the stock and advise
            investors on entry and exit of that stock.
          </Typography>
          <Typography variant="h3" align="left" style={{ marginTop: "20px" }} component="h3">
            We are a team of analytics experts who utilize their skills in both
            technology find trends and manage data.
          </Typography>
          <Typography
            variant="h2"
            style={{
              marginTop: "20px",
              marginBottom: "20px",
              color: "#0D19A3",
            }}
            align="center"
            component="h2"
          >
            Team
          </Typography>
          <Grid
            container
            direction="column"
            spacing={3}
            justifyContent="center"
            alignItems="center"
            role="list"
            aria-label="Team members"
          >
            {[
              {
                name: "Arun Kumar Parayatham",
                image: "/images/arun.png",
                github: "https://github.com/aparayatham",
                initial: "A",
              },
              {
                name: "Venu Gopal Jilla",
                image: "/images/venu.png",
                github: "https://github.com/VenuGopalJilla",
                initial: "V",
              },
              {
                name: "Venkata Sai Krishna Nama",
                image: "/images/sai.png",
                github: "https://www.github.com/saikr789",
                initial: "V",
              },
            ].map(({ name, image, github, initial }) => (
              <Grid container item spacing={3} key={name} role="listitem" alignItems="center">
                <Grid item>
                  <Avatar
                    className={clsx(classes.large, classes.color)}
                    alt={name}
                    src={image}
                  >
                    <Typography variant="h5" component="span" aria-hidden="true">
                      {initial}
                    </Typography>
                  </Avatar>
                </Grid>
                <Grid item>
                  <Link
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub profile of ${name}`}
                    className={classes.link}
                  >
                    <Avatar className={classes.large}>
                      <GitHubIcon color="action" fontSize="large" aria-hidden="true" />
                    </Avatar>
                  </Link>
                </Grid>
                <Grid item>
                  <Typography variant="h5" component="h3">
                    {name}
                  </Typography>
                </Grid>
              </Grid>
            ))}
          </Grid>
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(About);
