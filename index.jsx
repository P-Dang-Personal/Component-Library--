import React from "react";
import ReactDOM from "react-dom/client";
import Badge from "./components/Badge/Badge";
import Banner from "./components/Banner/Banner";
import Card from "./components/Card/Card";
import brandIcon from "/icons/brandIcon.png";
import { FaAmazon } from "react-icons/fa";
import { FaBandcamp } from "react-icons/fa";

function App() {
  return (
    <>
      <section>
        <div className="component-container">
          <Badge color="green" shape="square">
            Badge Text
          </Badge>
          <Badge color="pink" shape="square">
            Badge Text
          </Badge>
          <Badge color="purple" shape="square">
            Badge Text
          </Badge>
          <Badge color="yellow" shape="pill">
            Warning!
          </Badge>
          <Badge color="red" shape="pill">
            Warning!
          </Badge>
          <Badge color="indigo" shape="pill">
            Warning!
          </Badge>
        </div>
      </section>
      <section>
        <div className="component-container">
          <Banner
            status="success"
            title="Congratulations!"
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
          />
          <Banner
            status="warning"
            title="Attention"
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
          />
          <Banner
            status="error"
            title="There is a problem with your application"
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
          />
          <Banner
            status="neutral"
            title="Update available"
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
          />
          <Banner status="success" title="Congratulations!" />
          <Banner status="warning" title="Attention" />
          <Banner
            status="error"
            title="There is a problem with your application"
          />
          <Banner status="neutral" title="Update Available" />
        </div>
      </section>
      <section className="card-section">
        <Card
          icon={<FaBandcamp />}
          title="Easy Deployment"
          text="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
        />
        <Card
          icon={<FaBandcamp />}
          title="Easy Deployment"
          text="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
        />
        <Card
          icon={<FaBandcamp />}
          title="Easy Deployment"
          text="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
        />
      </section>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
