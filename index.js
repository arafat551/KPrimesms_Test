import http from 'k6/http'
import { group } from 'k6'
export const options = {
  stages: [
    {duration: '2s', target: 2},
    {duration: '2s', target: 5},
    {duration: '2s', target: 1},
    {duration: '2s', target: 0},
  ],
};

export default function () {
  group("Connexion KprimeSMS", function () {
    let connct = http.get("https://account.kprimesms.com/login");
    let csrf = connct.body.match(/name="_token" value="(.+?)"/)[1];

    http.post("https://account.kprimesms.com/login", {
      email: "kondiraf551@gmail.com",
      password: "@Kprime228",
      _token: csrf,
    }
    );

  });
}