import { VuiAppLayout, VuiHorizontalRule, VuiLink, VuiSpacer, VuiText, VuiTextColor } from "../../../lib";
import { ArrowRightIcon, CreditCardIcon, HomeIcon, KeyIcon, LayersIcon, UsersIcon } from "lucide-react";

export const AltLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <VuiAppLayout
      navItems={[
        {
          iconBefore: <HomeIcon />,
          name: "Overview",
          path: "/"
        },
        {
          iconBefore: <LayersIcon />,
          name: "Corpora",
          path: "/app",
          pages: [
            { name: "Recently used" },
            { name: "Corpus 1", path: "/" },
            { name: "Corpus 2", path: "/" },
            { name: "Corpus 3", path: "/" },
            { name: "Corpus 4 with a really long name", path: "/" },
            { name: "Corpus 5", path: "/" },
            { name: "Corpus 6", path: "/" },
            { name: "Corpus 7", path: "/" },
            { name: "View all", path: "/", iconBefore: <ArrowRightIcon /> }
          ]
        },
        { iconBefore: <KeyIcon />, name: "API keys", path: "/" },
        { iconBefore: <UsersIcon />, name: "Authentication", path: "/" },
        { iconBefore: <CreditCardIcon />, name: "Team", path: "/" }
      ]}
      navContent={
        <>
          <VuiSpacer size="l" />
          <VuiHorizontalRule />
          <VuiSpacer size="l" />
          <VuiText>
            <p>
              <VuiTextColor color="subdued">
                Made by{" "}
                <VuiLink href="https://vectara.com/" target="_blank">
                  Vectara
                </VuiLink>
              </VuiTextColor>
            </p>
          </VuiText>
        </>
      }
    >
      {children}
    </VuiAppLayout>
  );
};
