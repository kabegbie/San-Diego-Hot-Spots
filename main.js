$.getJSON("data.json", function(topSpots) {
  topSpots.forEach(function(spot) {
    const name = spot.name;
    const description = spot.description;
    const location = spot.location;

    const mapUrl = `https://www.google.com/maps?q=${location[0]},${location[1]}`;

    const row = `
      <tr>
        <td>${name}</td>
        <td>${description}</td>
        <td>
            <a href="${mapUrl}" target="_blank">
              View Map
            </a>
        </td>
      </tr>
    `;

    $("#top-spots-table").append(row);
  });
});