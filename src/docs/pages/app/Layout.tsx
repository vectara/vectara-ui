import { useState } from "react";
import {
  ArrowRightIcon,
  BookIcon,
  BrainIcon,
  ChartLineIcon,
  CreditCardIcon,
  DatabaseIcon,
  HeartIcon,
  HistoryIcon,
  HomeIcon,
  KeyIcon,
  LightbulbIcon,
  LogOutIcon,
  TriangleAlertIcon,
  UserIcon,
  WrenchIcon
} from "lucide-react";
import {
  VuiAppSideNav,
  VuiAppSideNavLink,
  OptionListItem,
  VuiAccountButton,
  VuiCopyButton,
  VuiFlexContainer,
  VuiFlexItem,
  VuiIcon,
  VuiPopover,
  VuiText,
  VuiSpacer,
  VuiSearchInput,
  VuiLink,
  VuiButtonPrimary,
  VuiAppSideNavGroup,
  VuiIconButton
} from "../../../lib";

const AccountButton = () => {
  const options: OptionListItem<string>[] = [
    {
      value: "edit",
      label: "Manage account",
      color: "primary",
      testId: "profileOption",
      icon: (
        <VuiIcon>
          <UserIcon />
        </VuiIcon>
      )
    },
    {
      value: "signOut",
      label: "Sign out",
      color: "primary",
      testId: "signOutOption",
      icon: (
        <VuiIcon>
          <LogOutIcon />
        </VuiIcon>
      )
    }
  ];

  const info: { title: string; value: React.ReactNode }[] = [
    {
      title: "Customer ID",
      value: (
        <VuiFlexContainer spacing="xs" alignItems="center">
          <VuiFlexItem grow={false}>6327476328432</VuiFlexItem>

          <VuiFlexItem>
            <VuiCopyButton size="xs" value="6327476328432" />
          </VuiFlexItem>
        </VuiFlexContainer>
      )
    }
  ];

  return <VuiAccountButton userName="Falcor" email="falcor@neverendingstory.com" options={options} info={info} />;
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<
    "home" | "corpora" | "agents" | "tools" | "llms" | "apiKeys" | "team" | "usage" | "billing" | "health" | "docs"
  >("home");

  const navContent = (
    <>
      <VuiFlexContainer spacing="xs" alignItems="center">
        <VuiFlexItem grow={1} shrink={0}>
          <VuiAppSideNavLink
            name="Home"
            iconBefore={<HomeIcon />}
            data-testid="navHome"
            onClick={() => setActiveItem("home")}
            isSelected={activeItem === "home"}
          />
        </VuiFlexItem>

        <VuiFlexItem grow={0} shrink={0}>
          <VuiIconButton
            color="neutral"
            aria-label="Recent items"
            tooltip={{
              position: "right"
            }}
            icon={
              <VuiIcon>
                <HistoryIcon />
              </VuiIcon>
            }
          />
        </VuiFlexItem>
      </VuiFlexContainer>

      <VuiSpacer size="l" />

      <VuiAppSideNavGroup title="Build">
        <VuiAppSideNavLink
          name="Agents"
          iconBefore={<BrainIcon />}
          data-testid="navAgents"
          onClick={() => setActiveItem("agents")}
          isSelected={activeItem === "agents"}
        />

        <VuiAppSideNavLink
          name="Corpora"
          iconBefore={<DatabaseIcon />}
          data-testid="navCorpora"
          onClick={() => setActiveItem("corpora")}
          isSelected={activeItem === "corpora"}
        />

        <VuiAppSideNavLink
          name="Tools"
          iconBefore={<WrenchIcon />}
          data-testid="navTools"
          onClick={() => setActiveItem("tools")}
          isSelected={activeItem === "tools"}
        />

        <VuiAppSideNavLink
          name="LLMs"
          iconBefore={<LightbulbIcon />}
          data-testid="navLlms"
          onClick={() => setActiveItem("llms")}
          isSelected={activeItem === "llms"}
        />
      </VuiAppSideNavGroup>

      <VuiSpacer size="l" />

      <VuiAppSideNavGroup title="Collaborate">
        <VuiAppSideNavLink
          name="API keys"
          iconBefore={<KeyIcon />}
          data-testid="navApiKeys"
          onClick={() => setActiveItem("apiKeys")}
          isSelected={activeItem === "apiKeys"}
        />

        <VuiAppSideNavLink
          name="Team"
          iconBefore={<UserIcon />}
          data-testid="navTeam"
          onClick={() => setActiveItem("team")}
          isSelected={activeItem === "team"}
        />
      </VuiAppSideNavGroup>

      <VuiSpacer size="l" />

      <VuiAppSideNavGroup title="Manage">
        <VuiAppSideNavLink
          name="Usage"
          iconBefore={<ChartLineIcon />}
          data-testid="navUsage"
          onClick={() => setActiveItem("usage")}
          isSelected={activeItem === "usage"}
        />

        <VuiAppSideNavLink
          name="Billing"
          iconBefore={<CreditCardIcon />}
          data-testid="navBilling"
          onClick={() => setActiveItem("billing")}
          isSelected={activeItem === "billing"}
        />

        <VuiAppSideNavLink
          name="Health"
          iconBefore={<HeartIcon />}
          data-testid="navHealth"
          iconAfterAlignEnd
          iconAfter={<TriangleAlertIcon />}
          onClick={() => setActiveItem("health")}
          isSelected={activeItem === "health"}
        />

        <VuiPopover
          anchorSide="rightUp"
          isOpen={isOpen}
          setIsOpen={() => setIsOpen(!isOpen)}
          padding={true}
          header="Documentation"
          button={
            <VuiAppSideNavLink
              name="Docs"
              iconBefore={<BookIcon />}
              data-testid="navDocs"
              onClick={() => setActiveItem("docs")}
              isSelected={activeItem === "docs"}
            />
          }
        >
          <div style={{ width: "280px" }}>
            <VuiSearchInput size="m" placeholder="Search docs" />
            <VuiSpacer size="s" />
            <VuiFlexContainer alignItems="center" spacing="l" justifyContent="start">
              <VuiText size="m">
                <VuiLink href="https://docs.vectara.com/docs/rest-api" target="_blank">
                  <VuiFlexContainer alignItems="center" spacing="xxs" justifyContent="start">
                    <VuiFlexItem>API reference</VuiFlexItem>
                    <VuiFlexItem>
                      <VuiIcon size="s">
                        <ArrowRightIcon />
                      </VuiIcon>
                    </VuiFlexItem>
                  </VuiFlexContainer>
                </VuiLink>
              </VuiText>

              <VuiText size="m">
                <VuiLink href="https://docs.vectara.com" target="_blank">
                  <VuiFlexContainer alignItems="center" spacing="xxs" justifyContent="start">
                    <VuiFlexItem>Docs</VuiFlexItem>
                    <VuiFlexItem>
                      <VuiIcon size="s">
                        <ArrowRightIcon />
                      </VuiIcon>
                    </VuiFlexItem>
                  </VuiFlexContainer>
                </VuiLink>
              </VuiText>
            </VuiFlexContainer>
          </div>
        </VuiPopover>
      </VuiAppSideNavGroup>
    </>
  );

  return (
    <>
      <div className="appExampleNav">
        <VuiAppSideNav size="l" canCollapseSelf={false} content={navContent} />

        <div className="appExampleNav__bottom">
          <VuiButtonPrimary color="success" size="m" fullWidth>
            Trial ends in 3 days
          </VuiButtonPrimary>

          <VuiSpacer size="s" />

          <AccountButton />
        </div>
      </div>
      <div className="appExampleLayout">{children}</div>
    </>
  );
};
