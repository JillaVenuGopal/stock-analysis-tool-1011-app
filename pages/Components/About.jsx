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
    color: "#000000",
    backgroundColor: "#15A85D", // Darker green for better contrast
  },
});

class About extends React.Component {
  componentDidMount = () => {
    console.log("About");
  };

  render() {
    const { classes } = this.props;
    return (
      <main>
        <section aria-labelledby="about-us-title" style={{ padding: "25px", margin: "10px" }}>
          <Typography
            id="about-us-title"
            variant="h2"
            style={{ color: "#0D19A3" }}
            align="center"
            component="h1"
          >
            About Us
          </Typography>
          <Typography variant="body1" align="left">
            <span
              style={{ backgroundColor: "#15A85D", color: "#FFFFFF", padding: "0 4px" }}
              aria-label="Stock Vestor"
            >
              Stock Vestor
            </span>{" "}
            is a tool for investors to optimize their returns of the given company in midterm investments. This tool considers each stock, understands the trend of the stock for short and longer periods, evaluates volatility and risk of the stock, assesses the effect of market sentiment and corporate actions on the stock and advises investors on entry and exit of that stock.
          </Typography>
          <Typography variant="body1" align="left" style={{ marginTop: "20px" }}>
            We are a team of analytics experts who utilize their skills in both technology find trends and manage data.
          </Typography>
          <Typography
            variant="h3"
            style={{ marginTop: "20px", marginBottom: "20px", color: "#0D19A3" }}
            align="center"
            component="h2"
            id="team-title"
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
            aria-labelledby="team-title"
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
                    <span aria-hidden="true" style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                      {initial}
                    </span>
                  </Avatar>
                </Grid>
                <Grid item>
                  <Link
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub profile of ${name}, opens in new tab`}
                  >
                    <Avatar className={classes.large} role="img" aria-hidden="true">
                      <GitHubIcon color="action" fontSize="large" />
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
        </section>
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(About);
