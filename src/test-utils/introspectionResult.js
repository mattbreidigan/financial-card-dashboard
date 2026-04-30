/* eslint-disable */

/**
 * This is the result of running an introspection query against gql endpoint.
 * It should be updated when the schema changes.
 *
 * To Update, you can manually add a field.
 *
 * Or, to update it with what's currently existing on the server schema, you can:
 * 1. Take the query from ./introspectionQuery.js
 (which was taken from this commit: https://github.com/graphql/graphql-js/blob/0b72e7038761bec9fb5319cc08ea93ff8b071a9c/src/utilities/introspectionQuery.js#L15-L105)
 * 2. Run it in Feen
 * 3. Replace the existing JSON here
 *
 */

export default {
  data: {
    __schema: {
      queryType: {
        name: 'Query'
      },
      mutationType: {
        name: 'Mutation'
      },
      subscriptionType: null,
      types: [
        {
          kind: 'OBJECT',
          name: 'Query',
          description: null,
          fields: [
            {
              name: 'card',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'bank',
              description: null,
              args: [
                {
                  name: 'routing',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Bank',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'zendesk',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Zendesk',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'nudge',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Nudge',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'config',
              description: null,
              args: [
                {
                  name: 'configName',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'experiment',
              description: null,
              args: [
                {
                  name: 'experimentId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Card',
          description: 'The card',
          fields: [
            {
              name: 'id',
              description: 'Unique id of the card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Long',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'userId',
              description: 'Unique id of the user',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Long',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'firstName',
              description: 'First name associated with the card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastName',
              description: 'Last name associated with the card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'email',
              description: 'Email associated with the card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'validatedAddress',
              description:
                "A record of an address that's been validated by a data provider",
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'ValidatedAddress',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'mobilePhone',
              description: 'Mobile phone number associated with the card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isRewardsCard',
              description: 'True if the card is a rewards card',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'rewardsRate',
              description: '2 decimal places',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'BigDecimal',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },

            {
              name: 'isInternal',
              description:
                '[DEPRECATED] Use treatments.isSuperUser; True if the card user is an internal employee',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'hasAnyActivations',
              description: 'True if this card has been activated',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: true,
              deprecationReason: 'No longer used'
            },
            {
              name: 'homePhone',
              description: 'Many users do not list a home phone',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'activationStatus',
              description: 'Activation status of the card',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'last4',
              description: 'Newly created cards will not have a last4',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'billingCycle',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'balance',
              description:
                '[DEPRECATED] Amount in cents. Use currentBalance going forward',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'currentBalance',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'statementBalance',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'remainingStatementBalance',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'available',
              description:
                '[DEPRECATED] Amount in cents. Use availableCredit going forward',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'availableCredit',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'creditLimit',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'minDue',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'dueDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'printDueDate',
              description:
                "For users who haven't recieved their first statement, we calculate this with fis bill day to due date map",
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastPaymentDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastPaymentAmount',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'nextAutoPayAmount',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'nextAutoPayDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'autoPayStatus',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'apr',
              description:
                '[DEPRECATED] 2 decimal places. Use purchaseApr going forward.',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'BigDecimal',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'purchaseApr',
              description: '2 decimal places',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'BigDecimal',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'annualFee',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'originationDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'hasAccessToCardDash',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'nextStatementCloseDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'autoPay',
              description: 'todo',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'AutoPay',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'hasAutoPay',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'expirationDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pendingBalance',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cashAdvanceApr',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'BigDecimal',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cashAdvanceCreditLimit',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cashAdvanceAvailableCreditLimit',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pendingTransactions',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'postedTransactions',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pendingTransactions',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'postedTransactions',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'transactions',
              description: null,
              args: [
                {
                  name: 'state',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'states',
                  description: null,
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'SCALAR',
                      name: 'String',
                      ofType: null
                    }
                  },
                  defaultValue: null
                },
                {
                  name: 'type',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'blockCode',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'reclassCode',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'accountDescription',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'creditScoreInfo',
              description: 'todo',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'CreditScoreInfo',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'activePump',
              description:
                'The default pump if defined by the customer. Otherwise, this will be the pump last used, or null if a user has not set up a pump yet',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Pump',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pumps',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: 'Pump',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'docsToApprove',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Doc',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'accountOpenedDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'numberOfDelinquentDays',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'statements',
              description: null,
              args: [
                {
                  name: 'id',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Statement',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'educationCourses',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Course',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cardName',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'partnerBankCode',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'katabatSSOUrl',
              description: 'katabat sso url',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'delinquencyStatus',
              description: 'todo',
              args: [],
              type: {
                kind: 'ENUM',
                name: 'DelinquencyStatusEnum',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'chargeOffCode',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'state',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastStatementCloseDate',
              description:
                'Null for new users who have not received their first statement',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'treatments',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Treatments',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'zendeskNotifications',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'ZendeskNotification',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastUpdated',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'dataSource',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'issuanceState',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'issuanceType',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'hasActivePaymentPlan',
              description: 'True if user has an active payment plan',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isPaymentPlanEligible',
              description: 'True if user is eligible for a payment plan',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'addressChangeEligibility',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'ChangeAddressEligibility',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cardActivationEligibility',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'CardActivationEligibility',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'filteredTransactions',
              description: null,
              args: [
                {
                  name: 'states',
                  description: null,
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'SCALAR',
                      name: 'String',
                      ofType: null
                    }
                  },
                  defaultValue: null
                },
                {
                  name: 'types',
                  description: null,
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'SCALAR',
                      name: 'String',
                      ofType: null
                    }
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Transaction',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'recurringPayment',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'RecurringPayment',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isMLA',
              description:
                'True if the card is booked on an MLA (Military Lending Act) pricing configuration and has MLA terms',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'SCALAR',
          name: 'Long',
          description: 'Long type',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'SCALAR',
          name: 'String',
          description: 'Built-in String',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'ValidatedAddress',
          description: null,
          fields: [
            {
              name: 'street1',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'street2',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'city',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'state',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'zip',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'validatedAt',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'SCALAR',
          name: 'Boolean',
          description: 'Built-in Boolean',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'SCALAR',
          name: 'Int',
          description: 'Built-in Int',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'SCALAR',
          name: 'BigDecimal',
          description: 'Built-in java.math.BigDecimal',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'AutoPay',
          description: null,
          fields: [
            {
              name: 'initiated',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'appliedDay',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'debitFrequency',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pump',
              description: 'todo',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Pump',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'properties',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Pump',
          description: null,
          fields: [
            {
              name: 'bank',
              description: 'todo',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Bank',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'number',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'accountLastFour',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isDefault',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'registerDate',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Bank',
          description: null,
          fields: [
            {
              name: 'customer',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'state',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'city',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'routing',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Transaction',
          description: null,
          fields: [
            {
              name: 'reference',
              description: 'Scheduled payments have no reference number',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'transactionDateTime',
              description: 'Unix timestamp',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'itemMessage',
              description:
                'Transaction message, which is either a merchant or a card payment',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'amount',
              description: 'Amount in cents',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'state',
              description: 'PENDING, POSTED, DECLINED',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: 'DEBIT, CREDIT, PAYMENT',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pump',
              description: 'For pending payments only',
              args: [],
              type: {
                kind: 'OBJECT',
                name: 'Pump',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'CreditScoreInfo',
          description: null,
          fields: [
            {
              name: 'ficoScore',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'vantageScore',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'fetchedAtDateTime',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Doc',
          description: null,
          fields: [
            {
              name: 'title',
              description: 'The title of the document',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'url',
              description: 'The URL address of the document',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'version',
              description: 'The version of the document',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Int',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'notes',
              description:
                'Notes about what is new in this version of the document',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Statement',
          description: null,
          fields: [
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'periodEndDate',
              description: 'Unix timestamp representing UTC date only',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'documentUrl',
              description: 'PDF format',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Course',
          description: null,
          fields: [
            {
              name: 'id',
              description: 'The unique id of the education course',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'dateCompleted',
              description:
                'The date the user completed this education course. [FE just checks this is not null]',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'ENUM',
          name: 'DelinquencyStatusEnum',
          description: null,
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: [
            {
              name: 'NOT_DQ',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'CO_DQ',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_5',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_30',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_60',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_90',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_120',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_150',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'DQ_180',
              description: null,
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Treatments',
          description: null,
          fields: [
            {
              name: 'appEnabled',
              description:
                'Indicates whether users should be able to use the mobile app at all',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'paymentsEnabled',
              description:
                'Indicates whether payments should currently be allowed in the mobile app',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isZendeskChatEnabled',
              description:
                'Indicated whether the zendesk chat is turned on for the card dashboard',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isOnCardDashTeam',
              description:
                '[DEPRECATED] Use isSuperUser now, Indicates whether the user is on the card dash team',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isSuperUser',
              description:
                'Indicates whether the has access to all features in both web and app',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isCardDashboardPaymentPlansEnabled',
              description:
                'Indicates whether autopay is accessible for card dash users',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cardDashShowDashOutage',
              description:
                'A temporary outage flag that will display an error message to all users trying to access card dash',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: true,
              deprecationReason: "Replaced with launch darkly flag"
            },
            {
              name: 'cardDashShowPaymentsOutage',
              description:
                'A temporary outage flag that will disable the ability to make immediate payments (scheduled payments still accessible) and display an outage error message',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isBankAccountManagementEnabled',
              description:
                'Indicates whether or not bank account management is enabled in the card dashboard',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: true,
              deprecationReason: 'this was a feature flag used 3 years ago'
            },
            {
              name: 'isPasswordSet',
              description: 'Indicates whether or not password has been set',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'hasAccessToChangeOfAddress',
              description:
                'Indicates whether or not change of address is enabled in the card dashboard per user',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'ZendeskNotification',
          description: null,
          fields: [
            {
              name: 'dateSent',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'content',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'agentEmail',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'agentName',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'endUserName',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'endUserEmail',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'endUserLendUpId',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'ticketId',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'id',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'ChangeAddressEligibility',
          description: null,
          fields: [
            {
              name: 'isEligible',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'failedRequirements',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: 'FailedRequirement',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'FailedRequirement',
          description: null,
          fields: [
            {
              name: 'code',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'message',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'CardActivationEligibility',
          description: null,
          fields: [
            {
              name: 'isEligible',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'failedRequirements',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: 'FailedRequirement',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'RecurringPayment',
          description: null,
          fields: [
            {
              name: 'scheduleId',
              description: 'Corresponds to the autopay_schedule ID',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Long',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'recurringPaymentType',
              description: 'Corresponds to the CardRecurringPaymentType enum',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'frequency',
              description: 'Corresponds to CardRecurringPaymentType.Frequency',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'paymentType',
              description: 'Corresponds to the CardPaymentType enum',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'amount',
              description:
                'Amount of recurring payment (only for arbitrary amount recurring payments)',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'pump',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'Pump',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'dayOfMonth',
              description:
                'Day of month when we will debit the customer - defined only for monthly recurring payments',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'dayOfWeek',
              description: 'Day of week 1 = Monday, 7 = Sunday',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'nextPaymentDate',
              description: 'Next scheduled payment date',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Long',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'initiatedDate',
              description: 'Date the auto payment was initiated',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Long',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'eftaUrl',
              description: 'URL for the signed EFTA for the recurring payment',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Zendesk',
          description: null,
          fields: [
            {
              name: 'jwt',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'notifications',
              description: 'todo',
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: 'ZendeskNotification',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Nudge',
          description: null,
          fields: [
            {
              name: 'amount',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'lastThreeAveragePaymentAmount',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: 'todo',
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: 'Mutation',
          description: null,
          fields: [
            {
              name: 'agreeToDocs',
              description: null,
              args: [
                {
                  name: 'agreed',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Boolean',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'docs',
                  description:
                    '[DEPRECATED] Doc urls to accept. Use docsWithVersions argument going forward.',
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'SCALAR',
                      name: 'String',
                      ofType: null
                    }
                  },
                  defaultValue: null
                },
                {
                  name: 'docsWithVersions',
                  description:
                    'Doc titles and versions to accept. Title maps to a document type.',
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'INPUT_OBJECT',
                      name: 'DocWithVersion',
                      ofType: null
                    }
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'addPump',
              description: null,
              args: [
                {
                  name: 'routing',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'account',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'setAsDefault',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Boolean',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'makePayment',
              description: 'Amount of payment (in cents)',
              args: [
                {
                  name: 'amount',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'authorizationText',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'nudgeAmount',
                  description:
                    'Optional - If a nudge was shown, the associated amount',
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'nudgeType',
                  description:
                    'Optional - If a nudge was shown, the associated nudge type',
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'schedulePayment',
              description: 'Date to schedule the payment for',
              args: [
                {
                  name: 'amount',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'authorizationText',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'paymentType',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'paymentDate',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'nudgeAmount',
                  description:
                    'Optional - If a nudge was shown, the associated amount',
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'nudgeType',
                  description:
                    'Optional - If a nudge was shown, the associated nudge type',
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'setupRecurringPayment',
              description:
                'Amount of payment (in cents) - only required for arbitrary amount payment type',
              args: [
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'authorizationHTML',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'recurringPaymentType',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'paymentStartDate',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'amount',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'modifyRecurringPayment',
              description:
                'Amount of payment (in cents) - only required for arbitrary amount payment type',
              args: [
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'authorizationHTML',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'recurringPaymentType',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'paymentStartDate',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'amount',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Int',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'schedulePaymentPlan',
              description:
                'List of payments to schedule (payment amount and payment date)',
              args: [
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'authorizationHTML',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'scheduledPayments',
                  description: null,
                  type: {
                    kind: 'LIST',
                    name: null,
                    ofType: {
                      kind: 'INPUT_OBJECT',
                      name: 'ScheduledPayment',
                      ofType: null
                    }
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'completeCourse',
              description: null,
              args: [
                {
                  name: 'courseId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'activate',
              description: null,
              args: [
                {
                  name: 'cardId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'cardLast4',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'ssnLast4',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'zip',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'dob',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'verifyCVV',
              description: null,
              args: [
                {
                  name: 'cvv',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'changeAddress',
              description: null,
              args: [
                {
                  name: 'street1',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'street2',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'city',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'state',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                },
                {
                  name: 'zip',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'String',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cancelScheduledPayment',
              description: null,
              args: [
                {
                  name: 'paymentId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'cancelRecurringPayment',
              description: null,
              args: [
                {
                  name: 'scheduleId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'addToExperiment',
              description: null,
              args: [
                {
                  name: 'experimentId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'disablePump',
              description: null,
              args: [
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'setDefaultPump',
              description: null,
              args: [
                {
                  name: 'pumpId',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Long',
                    ofType: null
                  },
                  defaultValue: null
                }
              ],
              type: {
                kind: 'OBJECT',
                name: 'Card',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'INPUT_OBJECT',
          name: 'DocWithVersion',
          description: null,
          fields: null,
          inputFields: [
            {
              name: 'title',
              description: null,
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              defaultValue: null
            },
            {
              name: 'version',
              description: null,
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              defaultValue: null
            }
          ],
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'INPUT_OBJECT',
          name: 'ScheduledPayment',
          description: null,
          fields: null,
          inputFields: [
            {
              name: 'amount',
              description: null,
              type: {
                kind: 'SCALAR',
                name: 'Int',
                ofType: null
              },
              defaultValue: null
            },
            {
              name: 'paymentDate',
              description: null,
              type: {
                kind: 'SCALAR',
                name: 'Long',
                ofType: null
              },
              defaultValue: null
            }
          ],
          interfaces: null,
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__Schema',
          description:
            'A GraphQL Introspection defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, the entry points for query, mutation, and subscription operations.',
          fields: [
            {
              name: 'types',
              description: 'A list of all types supported by this server.',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'NON_NULL',
                    name: null,
                    ofType: {
                      kind: 'OBJECT',
                      name: '__Type',
                      ofType: null
                    }
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'queryType',
              description: 'The type that query operations will be rooted at.',
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: '__Type',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'mutationType',
              description:
                'If this server supports mutation, the type that mutation operations will be rooted at.',
              args: [],
              type: {
                kind: 'OBJECT',
                name: '__Type',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'directives',
              description:
                "'A list of all directives supported by this server.",
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'NON_NULL',
                    name: null,
                    ofType: {
                      kind: 'OBJECT',
                      name: '__Directive',
                      ofType: null
                    }
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'subscriptionType',
              description:
                "'If this server support subscription, the type that subscription operations will be rooted at.",
              args: [],
              type: {
                kind: 'OBJECT',
                name: '__Type',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__Type',
          description: null,
          fields: [
            {
              name: 'kind',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'ENUM',
                  name: '__TypeKind',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'name',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'description',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'fields',
              description: null,
              args: [
                {
                  name: 'includeDeprecated',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Boolean',
                    ofType: null
                  },
                  defaultValue: 'false'
                }
              ],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: '__Field',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'interfaces',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: '__Type',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'possibleTypes',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: '__Type',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'enumValues',
              description: null,
              args: [
                {
                  name: 'includeDeprecated',
                  description: null,
                  type: {
                    kind: 'SCALAR',
                    name: 'Boolean',
                    ofType: null
                  },
                  defaultValue: 'false'
                }
              ],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: '__EnumValue',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'inputFields',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'OBJECT',
                    name: '__InputValue',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'ofType',
              description: null,
              args: [],
              type: {
                kind: 'OBJECT',
                name: '__Type',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'ENUM',
          name: '__TypeKind',
          description: 'An enum describing what kind of type a given __Type is',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: [
            {
              name: 'SCALAR',
              description: 'Indicates this type is a scalar.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'OBJECT',
              description:
                'Indicates this type is an object. `fields` and `interfaces` are valid fields.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'INTERFACE',
              description:
                'Indicates this type is an interface. `fields` and `possibleTypes` are valid fields.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'UNION',
              description:
                'Indicates this type is a union. `possibleTypes` is a valid field.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'ENUM',
              description:
                'Indicates this type is an enum. `enumValues` is a valid field.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'INPUT_OBJECT',
              description:
                'Indicates this type is an input object. `inputFields` is a valid field.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'LIST',
              description:
                'Indicates this type is a list. `ofType` is a valid field.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'NON_NULL',
              description:
                'Indicates this type is a non-null. `ofType` is a valid field.',
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__Field',
          description: null,
          fields: [
            {
              name: 'name',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'description',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'args',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'NON_NULL',
                    name: null,
                    ofType: {
                      kind: 'OBJECT',
                      name: '__InputValue',
                      ofType: null
                    }
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: '__Type',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isDeprecated',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'deprecationReason',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__InputValue',
          description: null,
          fields: [
            {
              name: 'name',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'description',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'type',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'OBJECT',
                  name: '__Type',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'defaultValue',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__EnumValue',
          description: null,
          fields: [
            {
              name: 'name',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'String',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'description',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'isDeprecated',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'deprecationReason',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'OBJECT',
          name: '__Directive',
          description: null,
          fields: [
            {
              name: 'name',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'description',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'String',
                ofType: null
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'locations',
              description: null,
              args: [],
              type: {
                kind: 'LIST',
                name: null,
                ofType: {
                  kind: 'NON_NULL',
                  name: null,
                  ofType: {
                    kind: 'ENUM',
                    name: '__DirectiveLocation',
                    ofType: null
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'args',
              description: null,
              args: [],
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'LIST',
                  name: null,
                  ofType: {
                    kind: 'NON_NULL',
                    name: null,
                    ofType: {
                      kind: 'OBJECT',
                      name: '__InputValue',
                      ofType: null
                    }
                  }
                }
              },
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'onOperation',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: true,
              deprecationReason: 'Use `locations`.'
            },
            {
              name: 'onFragment',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: true,
              deprecationReason: 'Use `locations`.'
            },
            {
              name: 'onField',
              description: null,
              args: [],
              type: {
                kind: 'SCALAR',
                name: 'Boolean',
                ofType: null
              },
              isDeprecated: true,
              deprecationReason: 'Use `locations`.'
            }
          ],
          inputFields: null,
          interfaces: [],
          enumValues: null,
          possibleTypes: null
        },
        {
          kind: 'ENUM',
          name: '__DirectiveLocation',
          description:
            'An enum describing valid locations where a directive can be placed',
          fields: null,
          inputFields: null,
          interfaces: null,
          enumValues: [
            {
              name: 'QUERY',
              description: 'Indicates the directive is valid on queries.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'MUTATION',
              description: 'Indicates the directive is valid on mutations.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'FIELD',
              description: 'Indicates the directive is valid on fields.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'FRAGMENT_DEFINITION',
              description:
                'Indicates the directive is valid on fragment definitions.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'FRAGMENT_SPREAD',
              description:
                'Indicates the directive is valid on fragment spreads.',
              isDeprecated: false,
              deprecationReason: null
            },
            {
              name: 'INLINE_FRAGMENT',
              description:
                'Indicates the directive is valid on inline fragments.',
              isDeprecated: false,
              deprecationReason: null
            }
          ],
          possibleTypes: null
        }
      ],
      directives: [
        {
          name: 'include',
          description:
            'Directs the executor to include this field or fragment only when the `if` argument is true',
          locations: ['FIELD', 'FRAGMENT_SPREAD', 'INLINE_FRAGMENT'],
          args: [
            {
              name: 'if',
              description: 'Included when true.',
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              defaultValue: null
            }
          ]
        },
        {
          name: 'skip',
          description:
            "Directs the executor to skip this field or fragment when the `if`'argument is true.",
          locations: ['FIELD', 'FRAGMENT_SPREAD', 'INLINE_FRAGMENT'],
          args: [
            {
              name: 'if',
              description: 'Skipped when true.',
              type: {
                kind: 'NON_NULL',
                name: null,
                ofType: {
                  kind: 'SCALAR',
                  name: 'Boolean',
                  ofType: null
                }
              },
              defaultValue: null
            }
          ]
        }
      ]
    }
  }
};
