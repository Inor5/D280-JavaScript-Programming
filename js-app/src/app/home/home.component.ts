import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
<style>
  nav {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 10px;
    text-align: center;
    padding: 5px;
  }

 a {
  color: black;
  background-color: pink;
  border: 1px solid black;
  padding: 3px;
  font-weight: bold;
  }

  a.active {
    background-color: hotpink;
  }

  h1 {
  text-align: center;
  background-color: pink;
  }

  img {
    flex: auto;
    height: 80%;
  }
  
</style>


<nav>
  <a routerLink="" routerLinkActive="active">Home</a> 
  <a routerLink="map" routerLinkActive="active">Map</a>
</nav>


    <h1>World Map</h1>
    <div>
      <img src="https://innovsandbox.space/map-image.svg" style="width:100%;" alt="world map">
    </div>
  `,
})
export class HomeComponent {}
