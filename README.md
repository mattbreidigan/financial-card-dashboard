![favicon-ml-32](https://user-images.githubusercontent.com/54861428/141194192-63ca587f-4284-4363-bd7d-cbdfe5f939d5.png)

# The Card Dashboard

[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Apollo-GraphQL](https://img.shields.io/badge/-ApolloGraphQL-311C87?style=for-the-badge&logo=apollo-graphql)](https://www.apollographql.com/docs/react/)
[![Testing-Library](https://img.shields.io/badge/-TestingLibrary-%23E33332?style=for-the-badge&logo=testing-library&logoColor=white)](https://testing-library.com/docs/)

This project was bootstrapped with [Create React App](https://github.com/facebookincubator/create-react-app).

## Getting Started

Although this project is spun out like most react projects, we currently develop against our staging backend environments. The instructions below will allow you to authenticate with Okta Authentication in staging and query our GraphQL Server in staging.

- Setup node, npm, and configure npm registry
- Map hostnames to IP addresses
  - Add `127.0.0.1 local.missionlane-dev.com` and `127.0.0.1 local.missionlane-staging.com` to expose development and staging environments to your browser in your `/etc/hosts` file
  - Ensure the hosts file is in the `etc` directory in the root of your _machine_, not the root of your _user profile_
- `npm install`
- `npm run start:staging`
- Open up `https://local.missionlane-staging.com:8080/` in your browser
- Login with okta staging creds
  - To get access to staging creds, use one of these accounts with the password: `Password123`
  - If you still have trouble logging in, ping #team-external-experience in slack

## Workflow

### TL;DR

Here's the general flow:

1. Create a branch off of `main`
2. Develop your code
3. Test your changes using your [preview deploy](#preview-deploys)
4. Receive sign off from product/design (they can view and test using the preview deploy)
5. Create a PR against `main` and request approval
6. Merge into `main` (which [deploys to staging](#deploy-to-staging))
7. Create a release and deploy to Production. This requires External Experience approval. Once you've created the release, let us know in Slack.

> This application is deployed to Cloudflare Pages. Learn more from the internal deployment documentation.

### Preview Deploys

New branches should be created off of `main`. Any push to a branch will automatically create a preview deploy that you can access through the staging environment via your branch name.

Head on over to the staging dashboard and enter your branch name into the input at the top of the page and hit enter. That will automatically route you to your preview deploy. **Note:** Branch name aliases are lowercased and non-alphanumeric characters are replaced with a hyphen — for example, the `fix/api` branch creates the `fix-api.<project>.pages.dev` alias.

These preview deploys will allow you to test and demo your code before merging. If a change requires product approval, it should be reviewed and approved by the product team _before_ merging the PR.

### Deploy to Staging

Once your changes are complete and merged into `main`, they will automatically deploy as the new default to the staging environment. Once complete, in most cases you should immediately proceed to production.

### Deploy to Production

Create a new release and tag off of `main` (incrementing the version number). When you have published your release, it will automatically kick off a Deploy to Production workflow. This workflow run requires approval by the code owners before it will deploy your new release to production.

## Contributing

A new branch should be created off the current default, and when ready, a PR needs to be made pointing back at the default. Ideally, your PR is titled using the convention of PR type + Jira/Asana Ticket + Main Point of PR eg: `feat: AB-123/Add Foo To Bar Screen`. Check the wiki for a description of PR naming conventions.

Once your PR is created the test suite will run, any failing tests will prevent the PR from being merged. You can run the whole suite of tests locally with `npm run test` or you can run tests that match a regex with `npm run test SomeComponentName`. More information about testing is available in the internal wiki.

Your PR must be approved by one of the repo's code owners. Once approved, the code should be squashed merged. If your PR had multiple commits, the title of your PR should automatically become the merge commit message, if you only had a single commit in your PR you may have to copy the title in manually.
