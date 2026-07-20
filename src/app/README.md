# User Flow Documentation

The following diagrams illustrate the structure and flow of the "UPI Failure & Money Anxiety Recovery System".

## 1. User Flow Diagram

This diagram visualizes the step-by-step navigational path a user takes through the application.

```mermaid
graph TD
    %% Main Entry
    S1[1. Failure Entry] -->|Simulate Update| S2[2. Status Timeline]
    
    %% Educational Overlay
    S2 -->|What does this mean?| S3[3. Explanation Sheet]
    S3 -->|Close| S2
    
    %% Waiting Logic
    S2 -->|Wait Longer| S4[4. Smart Waiting]
    
    %% Branching Paths from Waiting
    S4 -->|Notify Me| S10[10. Status Notification]
    S4 -->|Simulate: Refund| S7[7. Resolution: Reversed]
    S4 -->|Simulate: Long Wait| S5[5. Escalation]
    
    %% Notification Loop
    S10 -->|Tap Notification| S6[6. Resolution: Credited]
    
    %% Support Loop
    S5 -->|Chat Support| S8[8. Support Handoff]
    
    %% Success Closure
    S6 -->|Done| S11[11. Learning]
    
    %% Failure & Protection Loop
    S7 -->|Retry Payment| S9[9. Duplicate Warning]
    
    S9 -->|Wait, check| S2
    S9 -->|Yes, send again| S1
    
    %% Return to Start
    S11 -->|Back to Home| S1
```

## 2. Site Map (Functional Groups)

```mermaid
graph TD
    subgraph Group1 [Status & Waiting 'Hold']
        direction TB
        S1[1. Failure Entry]
        S2[2. Status Timeline]
        S3[3. Explanation Sheet]
        S4[4. Smart Waiting]
    end

    subgraph Group2 [Resolution Paths 'Close']
        direction TB
        S6[6. Resolution: Credited]
        S7[7. Resolution: Reversed]
        S10[10. Status Notification]
        S11[11. Learning]
    end

    subgraph Group3 [Safety & Support 'Help']
        direction TB
        S5[5. Escalation Eligibility]
        S8[8. Support Handoff]
        S9[9. Duplicate Warning]
    end

    Group1 --> Group2
    Group1 --> Group3
    Group3 -.-> Group2
```

## Screen Inventory Details

### 1. Status & Waiting (The "Hold" Pattern)
*Focus: Keeping the user calm and informed.*
- **Screen 1: Failure Entry** (Initial soft landing)
- **Screen 2: Payment Status Timeline** (Transparency)
- **Screen 3: Explanation Bottom Sheet** (Education/Context)
- **Screen 4: Smart Waiting State** (Behavior shaping: discourages retry)

### 2. Resolution Paths (The "Close" Pattern)
*Focus: Delivering the final outcome clearly.*
- **Screen 6: Resolution — Payment Credited** (Success)
- **Screen 7: Resolution — Payment Reversed** (Failure/Safety)
- **Screen 10: Status Update Notification** (Re-engagement)
- **Screen 11: Learning / Reassurance** (Post-resolution education)

### 3. Safety & Support (The "Help" Pattern)
*Focus: Handling edge cases and protecting the user.*
- **Screen 5: Escalation Eligibility** (Transition to support)
- **Screen 8: Support Handoff** (Bot to Human transition)
- **Screen 9: Duplicate Payment Warning** (Active protection mechanism)
