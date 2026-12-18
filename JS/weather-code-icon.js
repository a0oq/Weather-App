let sunny = ["0"],
  partlyCloudy = ["1", "2"],
  cloudy = ["3"],
  fog = ["45", "48"],
  drizzle = ["51", "53", "55", "56", "57"],
  rain = ["61", "62", "63", "65", "66", "67", "80", "81", "82"],
  snow = ["71", "73", "75", "77", "85", "86"],
  thunderstorm = ["95", "96", "97", "99"];

export function weatherCode(weatherCode) {
  weatherCode = weatherCode.toString();
  return sunny.includes(weatherCode)
    ? "/assets/images/icon-sunny.webp"
    : partlyCloudy.includes(weatherCode)
      ? "/assets/images/icon-partly-cloudy.webp"
      : cloudy.includes(weatherCode)
        ? "/assets/images/icon-overcast.webp"
        : fog.includes(weatherCode)
          ? "/assets/images/icon-fog.webp"
          : drizzle.includes(weatherCode)
            ? "/assets/images/icon-drizzle.webp"
            : rain.includes(weatherCode)
              ? "/assets/images/icon-rain.webp"
              : snow.includes(weatherCode)
                ? "/assets/images/icon-snow.webp"
                : thunderstorm.includes(weatherCode)
                  ? "/assets/images/icon-storm.webp"
                  : "";
}
