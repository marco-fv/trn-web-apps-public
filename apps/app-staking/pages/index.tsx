import { Card, Content } from "@trnwa/staking/libs/components";
import { SpinnerIcon } from "@trnwa/staking/libs/icons";

export default function Home() {
	return (
		<Content>
			<Card cardClassName="bg-black h-[15em] items-center justify-center">
				<SpinnerIcon iconClassName="h-8 w-8 text-info" />
			</Card>
		</Content>
	);
}
