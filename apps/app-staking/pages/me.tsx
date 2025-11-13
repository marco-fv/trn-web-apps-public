import { Card, Content, ViewStake } from "@trnwa/staking/libs/components";

export default function Me() {
	return (
		<Content>
			<Card cardClassName="bg-black">
				<ViewStake rewards={3} />
			</Card>
		</Content>
	);
}
