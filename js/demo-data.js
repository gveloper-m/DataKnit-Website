/* Sample data for the #demo preview.
   Captured from the real find_conflicts, what_changed and get_entity_as_of tools run against the
   seeded 'Northwind Demo' tenant (UCIP backend/ucip/demo.py). Static: nothing here is live. */
window.DK_DEMO = {
 "ref": "2026-12-14T09:00:00+00:00",
 "find_conflicts": {
  "call": {},
  "sales": {
   "count": 3,
   "conflicts": [
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "values": [
      {
       "source": "slack",
       "value": "Signed",
       "observed_at": "2026-12-12T09:00:00Z",
       "source_updated_at": "2026-12-12T09:00:00Z",
       "url": "https://chat.example/archives/C01/p1710"
      },
      {
       "source": "hubspot",
       "value": "Negotiation",
       "observed_at": "2026-12-08T09:00:00Z",
       "source_updated_at": "2026-12-08T09:00:00Z",
       "url": "https://crm.example/deals/4907"
      }
     ],
     "platform_value": "Signed",
     "open_since": "2026-12-12T09:00:00Z"
    },
    {
     "entity": {
      "id": "0269074d-a357-4682-b787-3d6ac361f530",
      "name": "Helios portal rollout",
      "type": "project"
     },
     "field": "due_date",
     "values": [
      {
       "source": "notion",
       "value": "2027-04-30",
       "observed_at": "2026-12-02T09:00:00Z",
       "source_updated_at": "2026-12-02T09:00:00Z",
       "url": "https://wiki.example/portal-plan"
      },
      {
       "source": "jira",
       "value": "2027-02-15",
       "observed_at": "2026-11-24T09:00:00Z",
       "source_updated_at": "2026-11-24T09:00:00Z",
       "url": "https://tracker.example/PORTAL"
      }
     ],
     "platform_value": "2027-04-30",
     "open_since": "2026-12-02T09:00:00Z"
    },
    {
     "entity": {
      "id": "382ec600-75c3-4753-b2e8-fa0688fa42c7",
      "name": "Helios Energy renewal 2027",
      "type": "deal"
     },
     "field": "amount",
     "values": [
      {
       "source": "stripe",
       "value": 96000,
       "observed_at": "2026-11-30T09:00:00Z",
       "source_updated_at": "2026-11-30T09:00:00Z",
       "url": "https://billing.example/quotes/q_2291"
      },
      {
       "source": "hubspot",
       "value": 120000,
       "observed_at": "2026-11-14T09:00:00Z",
       "source_updated_at": "2026-11-14T09:00:00Z",
       "url": "https://crm.example/deals/4821"
      }
     ],
     "platform_value": 96000,
     "open_since": "2026-11-30T09:00:00Z"
    }
   ]
  },
  "admin": {
   "count": 4,
   "conflicts": [
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "values": [
      {
       "source": "slack",
       "value": "Signed",
       "observed_at": "2026-12-12T09:00:00Z",
       "source_updated_at": "2026-12-12T09:00:00Z",
       "url": "https://chat.example/archives/C01/p1710"
      },
      {
       "source": "hubspot",
       "value": "Negotiation",
       "observed_at": "2026-12-08T09:00:00Z",
       "source_updated_at": "2026-12-08T09:00:00Z",
       "url": "https://crm.example/deals/4907"
      }
     ],
     "platform_value": "Signed",
     "open_since": "2026-12-12T09:00:00Z"
    },
    {
     "entity": {
      "id": "ab7241fd-5107-4acd-bb81-63b20a7a5075",
      "name": "Orion Retail supply contract",
      "type": "deal"
     },
     "field": "payment_terms",
     "values": [
      {
       "source": "finance",
       "value": "60 days",
       "observed_at": "2026-12-06T09:00:00Z",
       "source_updated_at": "2026-12-06T09:00:00Z",
       "url": "https://erp.example/contracts/77"
      },
      {
       "source": "hubspot",
       "value": "30 days",
       "observed_at": "2026-11-24T09:00:00Z",
       "source_updated_at": "2026-11-24T09:00:00Z",
       "url": "https://crm.example/deals/5012"
      }
     ],
     "platform_value": "60 days",
     "open_since": "2026-12-06T09:00:00Z"
    },
    {
     "entity": {
      "id": "0269074d-a357-4682-b787-3d6ac361f530",
      "name": "Helios portal rollout",
      "type": "project"
     },
     "field": "due_date",
     "values": [
      {
       "source": "notion",
       "value": "2027-04-30",
       "observed_at": "2026-12-02T09:00:00Z",
       "source_updated_at": "2026-12-02T09:00:00Z",
       "url": "https://wiki.example/portal-plan"
      },
      {
       "source": "jira",
       "value": "2027-02-15",
       "observed_at": "2026-11-24T09:00:00Z",
       "source_updated_at": "2026-11-24T09:00:00Z",
       "url": "https://tracker.example/PORTAL"
      }
     ],
     "platform_value": "2027-04-30",
     "open_since": "2026-12-02T09:00:00Z"
    },
    {
     "entity": {
      "id": "382ec600-75c3-4753-b2e8-fa0688fa42c7",
      "name": "Helios Energy renewal 2027",
      "type": "deal"
     },
     "field": "amount",
     "values": [
      {
       "source": "stripe",
       "value": 96000,
       "observed_at": "2026-11-30T09:00:00Z",
       "source_updated_at": "2026-11-30T09:00:00Z",
       "url": "https://billing.example/quotes/q_2291"
      },
      {
       "source": "hubspot",
       "value": 120000,
       "observed_at": "2026-11-14T09:00:00Z",
       "source_updated_at": "2026-11-14T09:00:00Z",
       "url": "https://crm.example/deals/4821"
      }
     ],
     "platform_value": 96000,
     "open_since": "2026-11-30T09:00:00Z"
    }
   ]
  }
 },
 "what_changed": {
  "call": {
   "since": "2026-12-07"
  },
  "sales": {
   "found": true,
   "since": "2026-12-07T00:00:00+00:00",
   "count": 4,
   "changes": [
    {
     "entity": {
      "id": "0269074d-a357-4682-b787-3d6ac361f530",
      "name": "Helios portal rollout",
      "type": "project"
     },
     "field": "status",
     "source": "jira",
     "at": "2026-12-12T09:00:00Z",
     "kind": "changed",
     "from": "In progress",
     "to": "At risk"
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "source": "slack",
     "at": "2026-12-12T09:00:00Z",
     "kind": "first_seen",
     "from": null,
     "to": "Signed"
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "amount",
     "source": "hubspot",
     "at": "2026-12-11T09:00:00Z",
     "kind": "changed",
     "from": 80000,
     "to": 85000
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "source": "hubspot",
     "at": "2026-12-08T09:00:00Z",
     "kind": "changed",
     "from": "Proposal",
     "to": "Negotiation"
    }
   ],
   "note": "History starts when the platform first stored a value; changes in the source before that are not known."
  },
  "admin": {
   "found": true,
   "since": "2026-12-07T00:00:00+00:00",
   "count": 4,
   "changes": [
    {
     "entity": {
      "id": "0269074d-a357-4682-b787-3d6ac361f530",
      "name": "Helios portal rollout",
      "type": "project"
     },
     "field": "status",
     "source": "jira",
     "at": "2026-12-12T09:00:00Z",
     "kind": "changed",
     "from": "In progress",
     "to": "At risk"
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "source": "slack",
     "at": "2026-12-12T09:00:00Z",
     "kind": "first_seen",
     "from": null,
     "to": "Signed"
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "amount",
     "source": "hubspot",
     "at": "2026-12-11T09:00:00Z",
     "kind": "changed",
     "from": 80000,
     "to": 85000
    },
    {
     "entity": {
      "id": "38a36fa4-d966-4174-a7b0-296ba58c76de",
      "name": "Aegean Foods expansion",
      "type": "deal"
     },
     "field": "stage",
     "source": "hubspot",
     "at": "2026-12-08T09:00:00Z",
     "kind": "changed",
     "from": "Proposal",
     "to": "Negotiation"
    }
   ],
   "note": "History starts when the platform first stored a value; changes in the source before that are not known."
  }
 },
 "get_entity_as_of": {
  "call": {
   "entity": "Helios portal rollout",
   "as_of": "2026-11-01"
  },
  "sales": {
   "found": true,
   "entity": {
    "id": "0269074d-a357-4682-b787-3d6ac361f530",
    "name": "Helios portal rollout",
    "type": "project"
   },
   "as_of": "2026-11-01T00:00:00+00:00",
   "existed_in_platform": true,
   "facts": {
    "due_date": [
     {
      "source": "jira",
      "value": "2027-01-31",
      "recorded_at": "2026-10-15T09:00:00Z",
      "url": "https://tracker.example/PORTAL"
     }
    ],
    "status": [
     {
      "source": "jira",
      "value": "Planned",
      "recorded_at": "2026-10-15T09:00:00Z",
      "url": "https://tracker.example/PORTAL"
     }
    ]
   },
   "relationships": [
    {
     "type": "belongs_to",
     "connector": "hubspot",
     "direction": "out",
     "other_id": "41fc2c70-1b00-4953-be28-13f654588f36",
     "other_name": "Helios Energy",
     "other_type": "company"
    },
    {
     "type": "owned_by",
     "connector": "hubspot",
     "direction": "out",
     "other_id": "74d60a4f-dc5f-4e6d-aae0-0146282d38a0",
     "other_name": "Nikos Pappas",
     "other_type": "person"
    }
   ],
   "differs_from_now": [
    {
     "field": "due_date",
     "then": [
      "2027-01-31"
     ],
     "now": [
      "2027-02-15",
      "2027-04-30"
     ]
    },
    {
     "field": "status",
     "then": [
      "Planned"
     ],
     "now": [
      "At risk"
     ]
    }
   ],
   "note": "As recorded by the platform: a value is known from the moment it was first stored, not from when it changed in the source system."
  },
  "admin": {
   "found": true,
   "entity": {
    "id": "0269074d-a357-4682-b787-3d6ac361f530",
    "name": "Helios portal rollout",
    "type": "project"
   },
   "as_of": "2026-11-01T00:00:00+00:00",
   "existed_in_platform": true,
   "facts": {
    "due_date": [
     {
      "source": "jira",
      "value": "2027-01-31",
      "recorded_at": "2026-10-15T09:00:00Z",
      "url": "https://tracker.example/PORTAL"
     }
    ],
    "status": [
     {
      "source": "jira",
      "value": "Planned",
      "recorded_at": "2026-10-15T09:00:00Z",
      "url": "https://tracker.example/PORTAL"
     }
    ]
   },
   "relationships": [
    {
     "type": "belongs_to",
     "connector": "hubspot",
     "direction": "out",
     "other_id": "41fc2c70-1b00-4953-be28-13f654588f36",
     "other_name": "Helios Energy",
     "other_type": "company"
    },
    {
     "type": "owned_by",
     "connector": "hubspot",
     "direction": "out",
     "other_id": "74d60a4f-dc5f-4e6d-aae0-0146282d38a0",
     "other_name": "Nikos Pappas",
     "other_type": "person"
    }
   ],
   "differs_from_now": [
    {
     "field": "due_date",
     "then": [
      "2027-01-31"
     ],
     "now": [
      "2027-02-15",
      "2027-04-30"
     ]
    },
    {
     "field": "status",
     "then": [
      "Planned"
     ],
     "now": [
      "At risk"
     ]
    }
   ],
   "note": "As recorded by the platform: a value is known from the moment it was first stored, not from when it changed in the source system."
  }
 }
};
