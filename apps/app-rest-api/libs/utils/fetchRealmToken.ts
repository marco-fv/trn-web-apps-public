import { mongoAppId } from "@trnwa/app-rest-api/libs/config";
import { App, Credentials } from "realm-web";

let app: App;
export async function fetchRealmToken() {
	if (!app) app = new App({ id: mongoAppId });

	if (!app.currentUser) {
		await app.logIn(Credentials.anonymous());
	} else {
		await app.currentUser.refreshCustomData();
	}

	return app.currentUser!.accessToken;
}
